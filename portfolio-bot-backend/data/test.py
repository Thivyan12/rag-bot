import chromadb

client = chromadb.PersistentClient(
    path="./chroma_db"
)

collection = client.get_collection(
    "portfolio"
)

results = collection.query(
    query_texts=[
        "Tell me the what are all skills did Thivyann have?"
    ],
    n_results=3
)

for i, doc in enumerate(results["documents"][0], start=1):
    print(f"\nResult {i}")
    print(doc)