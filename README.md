# Personal RAG Bot – AI-Powered Portfolio Assistant

An AI-powered personal portfolio assistant built using Retrieval-Augmented Generation (RAG), enabling users to interact with portfolio information through natural language conversations.

The application combines a React-based frontend with a Python backend, vector-based document retrieval and LLM integration to generate context-aware responses grounded in portfolio information.

Instead of relying entirely on an LLM's general knowledge, the system retrieves relevant information from its knowledge base and uses that context to generate more relevant answers.

---

## 📑 Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Live Demo](#2-live-demo)
- [3. Screenshots](#3-screenshots)
- [4. Key Features](#4-key-features)
- [5. RAG Architecture](#5-rag-architecture)
- [6. Technology Stack](#6-technology-stack)
- [7. Installation and Setup](#7-installation-and-setup)
- [8. Docker Deployment](#8-docker-deployment)

---

## 1. Project Overview

Personal RAG Bot is an intelligent conversational assistant designed to represent personal portfolio information through an interactive AI interface.

Users can ask questions about portfolio-related information and receive contextual responses generated using a Retrieval-Augmented Generation pipeline.

The system follows a full-stack architecture:

- **Frontend:** Provides an interactive conversational interface.
- **Backend:** Handles requests, retrieval operations and LLM interactions.
- **Vector Database:** Stores and retrieves semantically relevant information.
- **LLM Integration:** Generates responses using retrieved contextual information.

The application is containerized using Docker, allowing the frontend and backend to run as independent services.

---

## 2. Live Demo

Explore the deployed application:

**[🚀 Visit Personal RAG Bot](https://personal-rag-bot.vercel.app/)**

---

## 3. Screenshots

### Landing Page

![Personal RAG Bot Landing Page](screenshots/landing-page.png)

---

## 4. Key Features

### 🧠 Retrieval-Augmented Generation

- Generates context-aware responses using retrieved information.
- Combines semantic retrieval with LLM-based response generation.
- Grounds responses in relevant portfolio knowledge.

### 🔍 Semantic Search

- Uses vector embeddings to represent information.
- Retrieves relevant content based on semantic similarity.
- Supports natural language queries rather than relying only on keyword matching.

### 💬 Conversational Interface

- Provides an interactive chat experience.
- Supports natural language questions.
- Displays AI-generated responses in a readable format.
- Renders formatted responses using Markdown.

### ⚡ Retrieval Optimization

- Integrates FlashRank for retrieval reranking.
- Helps prioritize relevant retrieved information before response generation.

### 🐳 Dockerized Architecture

- Separate Dockerfiles for frontend and backend.
- Uses Docker Compose to orchestrate both services.
- Provides a consistent environment for local development and deployment.

---

## 5. RAG Architecture

The application follows a Retrieval-Augmented Generation architecture in which user queries are processed through a retrieval pipeline before being passed to the language model.

### Architecture Diagram

```mermaid
flowchart LR
    A[User] --> B[React Frontend]
    B --> C[FastAPI Backend]

    C --> D[Query Processing]
    D --> E[Embedding and Retrieval]

    E --> F[ChromaDB]
    F --> G[Retrieved Documents]

    G --> H[FlashRank Reranking]
    H --> I[Relevant Context]

    I --> J[Google GenAI]
    J --> K[Generated Response]

    K --> C
    C --> B
    B --> A
```

## 6. Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.3.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)

### Backend

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Uvicorn](https://img.shields.io/badge/Uvicorn-4051B5?style=for-the-badge)

### AI and RAG

![ChromaDB](https://img.shields.io/badge/ChromaDB-5A45FF?style=for-the-badge)
![Google GenAI](https://img.shields.io/badge/Google_GenAI-4285F4?style=for-the-badge&logo=google&logoColor=white)
![FlashRank](https://img.shields.io/badge/FlashRank-Reranking-8A2BE2?style=for-the-badge)

### Caching and Configuration

![Upstash Redis](https://img.shields.io/badge/Upstash_Redis-00E9A3?style=for-the-badge&logo=redis&logoColor=black)
![Pydantic](https://img.shields.io/badge/Pydantic-E92063?style=for-the-badge&logo=pydantic&logoColor=white)
![Python Dotenv](https://img.shields.io/badge/Python_Dotenv-3776AB?style=for-the-badge)

### DevOps and Deployment

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Docker Compose](https://img.shields.io/badge/Docker_Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

---

## 8. Installation and Setup

### Prerequisites

- Python 3.12+
- Node.js 20+
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Thivyan12/rag-bot.git
```

### 2. Navigate to the Project

```bash
cd rag-bot
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd portfolio-bot-backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirement.txt
```

Configure the required environment variables in the backend `.env` file.

Start the backend:

```bash
uvicorn main:app --reload
```

The backend will be available at:

```text
http://localhost:8000
```

### 4. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd portfolio-bot-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at the local URL provided by Vite.

---

## 9. Docker Deployment

The application uses Docker to containerize the frontend and backend independently.

Docker Compose orchestrates both services and manages their startup configuration.

### Build and Start Containers

From the project root directory:

```bash
docker compose up --build -d
```

### Check Running Containers

```bash
docker compose ps
```

### View Container Logs

```bash
docker compose logs -f
```

View backend logs:

```bash
docker compose logs -f backend
```

View frontend logs:

```bash
docker compose logs -f frontend
```

### Stop Containers

```bash
docker compose down
```

### Docker Services

| Service | Container | Internal Port | Host Port |
|---|---|---:|---:|
| Frontend | rag-bot-frontend | 80 | 8080 |
| Backend | rag-bot-backend | 8000 | 8000 |

The frontend uses a multi-stage Docker build:

1. Node.js builds the React application.
2. Nginx serves the generated production build.

The backend runs using Python 3.12 and Uvicorn.

---

<p align="center">
  <b>Built with React, FastAPI, ChromaDB and Generative AI.</b>
  <br><br>
  Developed by <a href="https://github.com/Thivyan12">Thivyan12</a>
</p>
