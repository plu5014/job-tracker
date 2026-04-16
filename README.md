# Job Tracker

A full-stack web application for tracking job applications during a job search.

## Tech Stack

**Backend:** Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, JWT Auth  
**Frontend:** React, Vite, Axios

## Features

- User registration and login with JWT authentication
- Add, update, and delete job applications
- Track application status (Applied, Interviewing, Offered, Rejected)
- Search applications by company or role
- Filter by status
- Stats dashboard showing totals at a glance

## Project Structure

ob-tracker/
├── backend/
│   ├── app/
│   │   ├── auth/        # JWT authentication
│   │   ├── models/      # Database models
│   │   ├── routers/     # API endpoints
│   │   └── schemas/     # Pydantic schemas
│   └── requirements.txt
└── frontend/
└── src/
└── components/  # React components

## Getting Started

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

API docs available at `http://localhost:8000/docs`