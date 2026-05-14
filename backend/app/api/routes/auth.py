from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api import deps
from app.core import security
from app.db.models import User
from app.schemas.user import UserCreate, UserLogin, GoogleLogin, UserResponse, Token
from app.core.config import settings
from google.oauth2 import id_token
from google.auth.transport import requests

router = APIRouter()

@router.post("/register", response_model=UserResponse)
def register(user_in: UserCreate, db: Session = Depends(deps.get_db)):
    user = db.query(User).filter(User.email == user_in.email).first()
    if user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = security.get_password_hash(user_in.password)
    db_user = User(
        name=user_in.name,
        email=user_in.email,
        hashed_password=hashed_password,
        provider="local"
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.post("/login", response_model=Token)
def login(user_in: UserLogin, db: Session = Depends(deps.get_db)):
    user = db.query(User).filter(User.email == user_in.email).first()
    if not user or not user.hashed_password:
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    if not security.verify_password(user_in.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
        
    access_token = security.create_access_token(subject=user.id)
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/google", response_model=Token)
def google_login(google_in: GoogleLogin, db: Session = Depends(deps.get_db)):
    try:
        idinfo = id_token.verify_oauth2_token(
            google_in.credential, requests.Request(), settings.GOOGLE_CLIENT_ID
        )
        if not idinfo.get("email_verified"):
            raise HTTPException(status_code=400, detail="Google email not verified")
            
        email = idinfo["email"]
        name = idinfo.get("name", "Google User")
        google_id = idinfo["sub"]
        avatar_url = idinfo.get("picture")
        
        user = db.query(User).filter(User.email == email).first()
        if user:
            if not user.google_id:
                user.google_id = google_id
                user.avatar_url = avatar_url
                db.commit()
        else:
            user = User(
                name=name,
                email=email,
                provider="google",
                google_id=google_id,
                avatar_url=avatar_url
            )
            db.add(user)
            db.commit()
            db.refresh(user)
            
        access_token = security.create_access_token(subject=user.id)
        return {"access_token": access_token, "token_type": "bearer"}
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid Google token")

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(deps.get_current_user)):
    return current_user
