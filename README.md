# ACE Intelligence & Operations Platform

A modular enterprise platform foundation for ACE Group.

## Stack
- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS
- Backend: FastAPI, Python
- Database: PostgreSQL (Docker Compose)
- API contract: REST under `/api/v1`

## Requirements
- Node.js 20.9+
- Python 3.11+
- Docker Desktop (recommended)

## Run locally

### 1. Start PostgreSQL
```bash
docker compose up -d db
```

### 2. Start the API
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
API health: http://localhost:8000/health  
API docs: http://localhost:8000/docs

### 3. Start the frontend
In another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:3000

## Current foundation
- Responsive executive workspace shell
- Navigation structure for planned modules
- Frontend-to-backend health check
- FastAPI application with versioned API router
- PostgreSQL service definition
- Environment examples and initial architecture notes

## Important
Authentication, production authorisation, staff records, attendance, and all operational modules are not implemented yet. Do not use this scaffold with real ACE employee or programme data until security, access policies, and data governance are implemented and reviewed.

## Development rule
Implement each module behind role-aware APIs and database migrations. Keep secrets in environment variables; never commit `.env` files.
