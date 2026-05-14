# Admin Auth Dashboard

A full-stack project template with FastAPI backend and Vite frontend.

## 1. Setup Local Backend

1. Navigate to backend folder:
   ```bash
   cd backend
   ```
2. Create and activate virtual environment:
   ```bash
   # Windows
   python -m venv .venv
   .venv\Scripts\activate

   # Linux/macOS
   python3 -m venv .venv
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Setup environment variables:
   Copy `.env.example` to `.env` and fill in the values.
5. Run the application:
   ```bash
   uvicorn app.main:app --reload
   ```

## 2. Setup Local Frontend

1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup environment variables:
   Copy `.env.example` to `.env` and configure it.
4. Run the frontend:
   ```bash
   npm run dev
   ```

## 3. Run Docker Compose

To run the whole stack (Postgres, Backend, Frontend) using Docker Compose:
```bash
docker compose up -d
```

## 4. Run Alembic Migration

To generate and apply database migrations (make sure your Postgres DB is running):
```bash
cd backend
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
```

## 5. Google OAuth Client ID
Create a Google OAuth Client ID in Google Cloud Console and set `GOOGLE_CLIENT_ID` in backend `.env` and `VITE_GOOGLE_CLIENT_ID` in frontend `.env`.

## 6. Testing Auth API
You can test the API using tools like `curl`, Postman, or through the Swagger UI at `http://localhost:8000/docs`.

## 7. Access Dashboard
Navigate to `http://localhost:5173/admin/dashboard` in your browser.
