import os
import json
import chromadb

# -----------------------------------
# ChromaDB Setup
# -----------------------------------

client = chromadb.PersistentClient(
    path="./chroma_db"
)

collection = client.get_or_create_collection(
    name="portfolio"
)

# -----------------------------------
# Configuration
# -----------------------------------

ROOT_DIR = "./"

IGNORE_FOLDERS = {
    "chroma_db",
    "__pycache__",
    ".git",
    ".venv",
    "venv"
}

# -----------------------------------
# Build Text For Embedding
# -----------------------------------

# ... [Keep your imports and initial client configurations unchanged]

def build_embedding_text(data):
    retrieval = data.get("retrieval-metadata", {})
    parts = []

    tags = retrieval.get("tag")
    if tags:
        parts.append(f"Tags: {tags}")

    # FIXED: Changed from "technology" to "technologies" to match your JSON structure
    technologies = retrieval.get("technologies")
    if technologies:
        parts.append(f"Technologies: {technologies}")

    summary = data.get("summary")
    if summary:
        parts.append(f"Summary: {summary}")

    return "\n\n".join(parts)


def ingest_file(file_path):
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)

        retrieval = data.get("retrieval-metadata", {})
        doc_id = retrieval.get("id")

        if not doc_id:
            print(f"[SKIPPED] Missing id -> {os.path.basename(file_path)}")
            return

        title = retrieval.get("title", "")
        category = retrieval.get("category", "")
        
        # Extract your rich content fields here
        content = data.get("content", "")
        public_meta = data.get("public-metadata", {})

        embedding_text = build_embedding_text(data)

        existing = collection.get(ids=[doc_id])
        if existing["ids"]:
            print(f"[EXISTS] {os.path.basename(file_path)} -> {doc_id}")
            return

        # Upload everything to ChromaDB
        collection.add(
            ids=[doc_id],
            documents=[embedding_text],
            metadatas=[
                {
                    "id": doc_id,
                    "title": title,
                    "category": category,
                    # STRATEGY FIX: Store the rich content directly in the metadata block
                    "content": content,
                    "public_metadata": json.dumps(public_meta) # Must store nested dicts as a string string
                }
            ]
        )

        print(f"[UPLOADED] {os.path.basename(file_path)} -> {doc_id}")

    except Exception as e:
        print(f"[ERROR] {os.path.basename(file_path)} -> {str(e)}")

# ... [Keep your ingest_all() and __main__ blocks unchanged]
# -----------------------------------
# Traverse All Folders
# -----------------------------------

def ingest_all():

    total_files = 0

    for folder in os.listdir(ROOT_DIR):

        folder_path = os.path.join(
            ROOT_DIR,
            folder
        )

        if folder in IGNORE_FOLDERS:
            continue

        if not os.path.isdir(folder_path):
            continue

        print(
            f"\nScanning Folder: {folder}"
        )

        for file_name in os.listdir(
            folder_path
        ):

            if not file_name.endswith(
                ".json"
            ):
                continue

            total_files += 1

            file_path = os.path.join(
                folder_path,
                file_name
            )

            ingest_file(
                file_path
            )

    print(
        f"\nIngestion Completed. Processed {total_files} files."
    )


# -----------------------------------
# Start
# -----------------------------------

if __name__ == "__main__":
    ingest_all()