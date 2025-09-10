from pydantic import BaseModel
from typing import List, Optional

class EducationIn(BaseModel):
    degree: str
    institution: str
    year: str
    grade: str

class ExperienceIn(BaseModel):
    company: str
    designation: str
    start_date: str
    end_date: str
    skills: str

class SkillIn(BaseModel):
    skill_name: str

class LanguageIn(BaseModel):
    language: str
    proficiency: str

class RegisterResponse(BaseModel):
    membership_id: str
    message: str
