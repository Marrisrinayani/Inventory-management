# Inventory Management System — Full Starter (SQLite + Heroku CD)

This is a complete starter project for an Inventory Management System with:
- Flask backend (SQLite)
- React frontend (Vite)
- Docker + docker-compose
- GitHub Actions CI (tests + build)
- GitHub Actions CD: pushes Docker images and deploys to Heroku

## Quickstart (Docker)
1. Build and run:
```bash
docker compose up --build
```
2. Open:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Local dev (without Docker)
Backend:
```bash
cd backend
python -m venv venv
source venv/bin/activate   # or venv\Scripts\activate on Windows
pip install -r requirements.txt
flask db upgrade
flask run
```
Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Notes
- This project uses SQLite by default (easy for local/demo).
- To enable Heroku deploy via GitHub Actions, set repository secrets:
  - HEROKU_API_KEY
  - HEROKU_APP_NAME
  - DOCKERHUB_USERNAME (optional if pushing images)
  - DOCKERHUB_TOKEN (optional)
