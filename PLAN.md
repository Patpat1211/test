# Project Plan: Admin Auth Dashboard

## Phase 1: Infrastructure & Configuration
- [ ] Configure `docker-compose.yml` (PostgreSQL 5432, Backend 8000, Frontend 5173).
- [ ] Setup Github Actions (`ci.yml`) for backend/frontend/docker validation.
- [ ] Write `README.md` instructions.

## Phase 2: Backend Implementation
- [ ] Setup FastAPI app and Pydantic settings.
- [ ] Setup SQLAlchemy `User` model & Alembic.
- [ ] Implement Password Hashing & JWT utilities.
- [ ] Implement Auth APIs: `/api/auth/register`, `/api/auth/login`, `/api/auth/me`.
- [ ] Implement Google OAuth API: `/api/auth/google`.
- [ ] Implement Admin Dashboard API: `/api/admin/dashboard`.

## Phase 3: Frontend Implementation
- [ ] Initialize React Vite app with TailwindCSS.
- [ ] Setup Axios with JWT interceptors.
- [ ] Setup React Context for Authentication.
- [ ] Implement Public Routes (`/login`, `/register`).
- [ ] Implement Protected Route (`/admin/dashboard`).
- [ ] Integrate Google Login button & logic.

## Phase 4: Integration & Testing
- [ ] Test Auth flows (Local & Google).
- [ ] Validate dashboard data.
- [ ] Ensure CI/CD pipeline passes.
