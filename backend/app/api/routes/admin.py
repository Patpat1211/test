from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api import deps
from app.db.models import User

router = APIRouter()

@router.get("/dashboard")
def get_dashboard_stats(
    db: Session = Depends(deps.get_db),
    current_user: User = Depends(deps.get_current_user)
):
    total_users = db.query(User).count()
    return {
        "total_users": total_users,
        "revenue": 15000,
        "orders": 120,
        "active_sessions": 25
    }
