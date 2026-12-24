import os
import json
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from upstash_redis import Redis
from google import genai
import chromadb
from flashrank import Ranker, RerankRequest
from get_bot_content import generate_gemini_content_with_retry
from prompt.system_prompts import (
    STANDALONE_PROMPT,
    RESPONSE_GENERATION_PROMPT
)

app = FastAPI(title="Thivyan's RAG Portfolio Engine")

# Configure CORS for your React/Vercel frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this to your explicit production URL on Vercel later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

load_dotenv()

# Initialize Connections
redis_client = Redis.from_env()
gemini_client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

# Initialize ChromaDB Persistent Client & FlashRank
chroma_client = chromadb.PersistentClient(path="./chroma_db")
collection = chroma_client.get_or_create_collection(name="portfolio")

# FlashRank initializes automatically with its default ultralight ~4MB model
ranker = Ranker()

class QueryRequest(BaseModel):
    session_id: str
    question: str


@app.post("/api/chat")
async def handle_portfolio_rag_chat(request: QueryRequest):
    session_key = f"chat_history:{request.session_id}"
    
    print("\n" + "="*60)
    print(f"[BACKEND FLOW] New Request Received for Session: {request.session_id}")
    print(f"[BACKEND FLOW] User Input: '{request.question}'")
    print("="*60)
    
    try:
        # Extract available data from Upstash Redis
        raw_history = redis_client.get(session_key)
        chat_history = json.loads(raw_history) if raw_history else []
        history_length = len(chat_history)
        
        print(f"[REDIS LOG] History length found: {history_length} previous turns.")
        
        # Only compile standalone if history length > 0
        if history_length > 0:
            formatted_history = ""
            for turn in chat_history[-5:]: # Keep context pipeline tight
                formatted_history += f"User: {turn['User']}\nAgent: {turn['Agent']}\n"
            
            print("[REFINER LOG] Processing query reformulation through helper...")
            standalone_query = generate_gemini_content_with_retry(
                gemini_client=gemini_client,
                model_name="gemini-2.5-flash",
                contents=f"Chat History:\n{formatted_history}\nLatest Question: {request.question}",
                system_instruction=STANDALONE_PROMPT,
                temperature=0.1
            )
        else:
            print("[REFINER LOG] History empty. Skipping LLM refiner to save API quota.")
            standalone_query = request.question
            
        print(f"[REFINER LOG] Standalone Query Ready: '{standalone_query}'")
            
        # Pass standalone query to ChromaDB and get Top 5 answers
        chroma_results = collection.query(
            query_texts=[standalone_query],
            n_results=5
        )
        
        # Unpack Chroma documents and metadata safely
        retrieved_metadatas = chroma_results.get("metadatas", [[]])[0] or []
        retrieved_documents = chroma_results.get("documents", [[]])[0] or []
        print(f"[CHROMADB LOG] Fetched {len(retrieved_metadatas)} matching raw items.")
        
        # Format candidate passages for FlashRank using tag, technologies, and content
        if len(retrieved_metadatas) > 0:
            passages = []
            llm_contexts = []
            for idx, meta in enumerate(retrieved_metadatas):
                doc_text = retrieved_documents[idx] if idx < len(retrieved_documents) else ""
                rerank_parts = []
                for section in doc_text.split("\n\n"):
                    stripped = section.strip()
                    if stripped.startswith("Tags:") or stripped.startswith("Technologies:"):
                        rerank_parts.append(stripped)
                rerank_parts.append(f"Content: {meta.get('content', '')}")

                passages.append({
                    "id": idx,
                    "text": "\n".join(rerank_parts)
                })
                llm_contexts.append(
                    f"Public Metadata: {meta.get('public_metadata', '{}')}\nContent: {meta.get('content', '')}"
                )
            
            print("[RERANKER LOG] Sending tag, technologies, and content to FlashRank...")
            rerank_request = RerankRequest(query=standalone_query, passages=passages)
            rerank_results = ranker.rerank(rerank_request)
            
            top_3_passages = rerank_results[:3]
            context_text = "\n\n---\n\n".join([llm_contexts[item["id"]] for item in top_3_passages])
            print(f"[RERANKER LOG] Rerank complete. Retained top {len(top_3_passages)} records.")
        else:
            context_text = "No records found."
            print("[RERANKER LOG] Skipped. Context payload empty.")

        # Send context data to LLM with Response Generation prompt parameters
        generation_payload = f"Context Documents:\n{context_text}\n\nUser Question: {request.question}"
        
        print("[GENERATION LOG] Requesting structured answer from helper...")
        final_answer = generate_gemini_content_with_retry(
            gemini_client=gemini_client,
            model_name="gemini-2.5-flash",
            contents=generation_payload,
            system_instruction=RESPONSE_GENERATION_PROMPT,
            temperature=0.3
        )
        
        # Push newly created trace dictionary back to Upstash Redis (1hr TTL)
        new_turn = {
            "User": standalone_query,
            "Agent": final_answer
        }
        chat_history.append(new_turn)
        redis_client.set(session_key, json.dumps(chat_history), ex=3600)
        print("[REDIS LOG] New turn stored with updated session context.")
        
        print("\n" + "="*60)
        print("[BACKEND FLOW] Generation Complete. Shipped Payload.")
        print("="*60 + "\n")
        
        return {
            "standalone_query": standalone_query,
            "response": final_answer
        }
        
    except HTTPException as http_ex:
        # Pass through our cleanly formatted 503 exception to the frontend
        print(f"\n[API EXCEPTION] Service connection issue: {http_ex.detail}\n")
        raise http_ex
    except Exception as e:
        print(f"\n[CRITICAL ERROR] Execution failed: {str(e)}\n")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)