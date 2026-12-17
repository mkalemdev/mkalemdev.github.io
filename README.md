# KALEEM.DEV — Muhammad Kaleem Portfolio

Full-stack project with a pure Python **FastAPI** backend (`backend/`) and a **TypeScript / Next.js** frontend (`frontend/`).

## 1. Run the FastAPI Backend Locally

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Run backend tests:
```bash
pytest
```

## 2. Run the Next.js + TypeScript Frontend Locally

```bash
cd frontend
npm install
npm run typecheck
npm run dev
```

Open `http://localhost:3000` in your browser.
