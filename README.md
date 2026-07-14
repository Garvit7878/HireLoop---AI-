<div align="center">
  
# 🚀 HireLoop-AI

**Next-Generation AI-Powered Recruitment Platform**

[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)](https://www.prisma.io/)
[![Groq](https://img.shields.io/badge/Groq-F55036?style=for-the-badge&logo=groq&logoColor=white)](https://groq.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)

HireLoop-AI is a powerful, AI-driven applicant tracking system (ATS) that automates the recruitment pipeline. It bridges a robust Node.js backend with a Python AI microservice to parse resumes, extract structured data, and rank candidates against job descriptions using vector embeddings.

</div>

---

## 🌟 Key Features

- **🛡️ Secure Authentication**: JWT-based authentication for recruiters.
- **💼 Job Management**: Create, track, and manage job openings and their requirements.
- **🤖 AI Resume Parsing**: Upload PDFs and automatically extract candidate Name, Email, Phone, Skills, and Experience using **Groq (Llama 3 70B)** and **LangGraph**.
- **🧠 Semantic Candidate Ranking**: Automatically ranks applicants based on how well their skills match the job description using **HuggingFace (`all-MiniLM-L6-v2`)** vector embeddings and Cosine Similarity.
- **⚡ Microservice Architecture**: Heavy AI processing runs independently on a **FastAPI** server, ensuring the main **Express** backend remains lightning-fast.
- **🎨 Premium Frontend**: A stunning glassmorphic React SPA with dark mode, smooth animations and real-time AI ranking.

---

## 🏗️ Architecture

The project is a monorepo with **three main services**:

### 1. Frontend (`/frontend`)
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Premium Vanilla CSS with glassmorphism, dark mode, and micro-animations
- **Role**: A full SPA for recruiters — Auth, Dashboard, Job Management, Resume Upload, and AI Ranking views.

### 2. Backend (`/backend`)
- **Framework**: Node.js + Express.js + TypeScript
- **Database**: PostgreSQL (hosted on Supabase) via Prisma ORM
- **Role**: API Gateway — handles Auth (JWT), all CRUD operations, and proxies PDF uploads to the AI service.

### 3. AI Service (`/ai`)
- **Framework**: Python + FastAPI
- **AI/ML Stack**: LangGraph, Groq (Llama3-70b), PyTorch, sentence-transformers, pypdf
- **Role**: Dedicated microservice for PDF parsing, structured JSON extraction via Groq, and generating 384-dimensional vector embeddings.

```
Browser (React)
    │
    │ REST API (JWT)
    ▼
Express Backend (:4000)
    │               │
    │ Prisma ORM    │ HTTP POST (multipart PDF)
    ▼               ▼
Supabase       FastAPI AI Service (:8000)
(PostgreSQL)       │
                   │ LangGraph Pipeline
                   ├─ pypdf (text extraction)
                   ├─ Groq / Llama3 (JSON parsing)
                   └─ SentenceTransformers (embeddings)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- A Groq API Key (free at [console.groq.com](https://console.groq.com))

### 1. Setup the Backend (Express)
```bash
cd backend
npm install
```
Create a `.env` file in `backend/`:
```env
PORT=4000
DATABASE_URL="postgresql://user:password@host:port/db"
JWT_ACCESS_SECRET="your_access_secret"
JWT_REFRESH_SECRET="your_refresh_secret"
JWT_ACCESS_EXPIRY="15m"
JWT_REFRESH_EXPIRY="7d"
CORS_ORIGIN="http://localhost:5173"
AI_SERVICE_URL="http://localhost:8000"
```
Run migrations and start:
```bash
npx prisma db push
npm run dev
```
*(Runs on `http://localhost:4000`)*

### 2. Setup the AI Service (FastAPI)
```bash
cd ai
python -m venv venv
# Windows:
.\venv\Scripts\Activate.ps1
# Mac/Linux:
# source venv/bin/activate

pip install --no-cache-dir -r requirements.txt
```
Create a `.env` file in `ai/`:
```env
GROQ_API_KEY="your_groq_api_key_here"
```
Start the AI server:
```bash
uvicorn app.main:app --reload --port 8000
```
*(Runs on `http://localhost:8000`)*

### 3. Setup the Frontend (React/Vite)
```bash
cd frontend
npm install
npm run dev
```
*(Runs on `http://localhost:5173`)*

---

## 🛣️ API Endpoints

### Auth
- `POST /api/v1/auth/register` - Register a recruiter
- `POST /api/v1/auth/login` - Login to get JWT
- `GET /api/v1/auth/me` - Get current user (protected)

### Jobs
- `GET /api/v1/jobs` - List all jobs
- `POST /api/v1/jobs` - Create a job
- `GET /api/v1/jobs/:id` - Get a single job
- `PATCH /api/v1/jobs/:id/close` - Close a job
- `GET /api/v1/jobs/:id/rank` - Get candidates ranked by AI match score

### Resumes & AI
- `POST /api/v1/resumes/upload` - Upload PDFs (multipart/form-data with `jobId`)

### AI Service (internal)
- `POST /api/v1/ai/process-resumes` - Process PDF files through LangGraph pipeline
- `POST /api/v1/ai/embed` - Generate embedding for text

---

## 🧪 Testing the Project

1. Open `http://localhost:5173` in your browser.
2. **Register** a recruiter account.
3. Click **Create Job** — fill in a title, department, description, and AI requirements.
4. On the Job Details page, click **Select PDFs** and upload any candidate PDF resumes.
5. Watch the AI pipeline parse, structure, and rank each candidate with a **% Match Score** in real-time!

---
<div align="center">
  <i>Built for the Future of Hiring.</i>
</div>
