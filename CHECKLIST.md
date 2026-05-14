# Project Checklist

## Project Setup
- [x] Create basic folder structure
- [x] Create initial placeholder files
- [x] Define `docker-compose.yml` config
- [ ] Setup GitHub Actions

## Backend
- [x] `core/config.py` - Pydantic settings
- [x] `db/database.py` & `db/models.py` (User model)
- [x] Alembic initialized & migration created
- [x] `core/security.py` (bcrypt, JWT)
- [x] POST `/api/auth/register`
- [x] POST `/api/auth/login`
- [x] POST `/api/auth/google`
- [x] GET `/api/auth/me`
- [x] GET `/api/admin/dashboard`
- [x] App configured with CORS

## Frontend
- [x] Dependencies installed (react-router, axios, tailwindcss)
- [x] API client configured (`axios.ts`)
- [x] `AuthContext.tsx`
- [x] `ProtectedRoute` wrapper
- [x] `Login` page
- [x] `Register` page
- [x] `AdminDashboard` page
- [x] Integration with Google OAuth

## Documentation
- [x] README.md updated with setup instructions
