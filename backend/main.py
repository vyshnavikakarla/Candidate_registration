from fastapi import FastAPI, Form, UploadFile, File, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import json, os, shutil
from api import models, crud
from api.database import engine, SessionLocal

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
PROFILE_DIR = os.path.join(UPLOAD_DIR, "profile_photos")
RESUME_DIR = os.path.join(UPLOAD_DIR, "resumes")
os.makedirs(PROFILE_DIR, exist_ok=True)
os.makedirs(RESUME_DIR, exist_ok=True)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/api/register/")
async def register(
    name: str = Form(...),
    dob: str = Form(...),
    gender: str = Form(...),
    contact: str = Form(...),
    email: str = Form(...),
    city: str = Form(None),
    state: str = Form(None),
    country: str = Form(None),
    pin: str = Form(None),
    education: str = Form(...),
    experience: str = Form(...),
    skills: str = Form(...),
    languages: str = Form(...),
    profile_photo: UploadFile = File(None),
    resume: UploadFile = File(None),
    db: Session = Depends(get_db)
):
    # Save files
    profile_path = None
    resume_path = None
    if profile_photo:
        profile_path = os.path.join(PROFILE_DIR, profile_photo.filename)
        with open(profile_path, "wb") as f:
            shutil.copyfileobj(profile_photo.file, f)
    if resume:
        resume_path = os.path.join(RESUME_DIR, resume.filename)
        with open(resume_path, "wb") as f:
            shutil.copyfileobj(resume.file, f)

    # Parse JSON arrays
    edu_list = json.loads(education)
    exp_list = json.loads(experience)
    skills_list = json.loads(skills)
    languages_list = json.loads(languages)

    user_data = {
        'name': name, 'dob': dob, 'gender': gender,
        'contact': contact, 'email': email,
        'city': city, 'state': state, 'country': country, 'pin': pin
    }

    user = crud.create_user(db, user_data, profile_path, resume_path)
    crud.add_education(db, user.id, edu_list)
    crud.add_experience(db, user.id, exp_list)
    crud.add_skills(db, user.id, skills_list)
    crud.add_languages(db, user.id, languages_list)

    return {"membership_id": user.membership_id, "message": "Profile Created Successfully!"}

