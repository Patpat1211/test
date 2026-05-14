---
trigger: always_on
---

# Project Rules

This is a full-stack admin authentication dashboard project.

## Stack

- Backend: Python FastAPI
- Frontend: React Vite TypeScript
- Database: PostgreSQL
- Auth: JWT, Google OAuth
- Infra: Docker, Docker Compose
- CI/CD: GitHub Actions

## Rules for Agent

- Always inspect existing files before editing.
- Always create or update PLAN.md before coding.
- Always update CHECKLIST.md after each major step.
- Do not delete files outside the project root.
- Do not run destructive commands like rm -rf, git reset --hard, or docker volume prune.
- Never hardcode secrets.
- Use environment variables for JWT secret, database URL, and Google Client ID.
- Keep backend and frontend separated.
- Backend API must be under /api.
- Frontend dashboard route must be /admin/dashboard.
- After implementation, run backend check, frontend build, and docker compose validation.
