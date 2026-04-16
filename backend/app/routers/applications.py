from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.application import Application, Company
from app.auth.dependencies import get_current_user
from app.models.user import User

router = APIRouter(prefix="/applications", tags=["applications"])


@router.post("/", status_code=201)
def create_application(data: dict, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    company = db.query(Company).filter(
        Company.name == data.get("company_name"),
        Company.user_id == current_user.id
    ).first()

    if not company:
        company = Company(
            name=data.get("company_name"),
            user_id=current_user.id
        )
        db.add(company)
        db.commit()
        db.refresh(company)

    new_app = Application(
        user_id=current_user.id,
        company_id=company.id,
        role_title=data.get("role_title"),
        status=data.get("status", "applied"),
        notes=data.get("notes"),
        job_url=data.get("job_url"),
        salary_min=data.get("salary_min"),
        salary_max=data.get("salary_max"),
    )
    db.add(new_app)
    db.commit()
    db.refresh(new_app)
    return {"id": new_app.id, "company": company.name, "role_title": new_app.role_title, "status": new_app.status}


@router.get("/")
def get_applications(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    apps = db.query(Application).filter(Application.user_id == current_user.id).all()
    result = []
    for app in apps:
        result.append({
            "id": app.id,
            "company": app.company.name,
            "role_title": app.role_title,
            "status": app.status,
            "notes": app.notes,
            "created_at": app.created_at,
        })
    return result


@router.get("/{application_id}")
def get_application(application_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    app = db.query(Application).filter(Application.id == application_id, Application.user_id == current_user.id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return {
        "id": app.id,
        "company": app.company.name,
        "role_title": app.role_title,
        "status": app.status,
        "notes": app.notes,
        "job_url": app.job_url,
        "salary_min": app.salary_min,
        "salary_max": app.salary_max,
        "created_at": app.created_at,
    }


@router.put("/{application_id}")
def update_application(application_id: int, data: dict, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    app = db.query(Application).filter(Application.id == application_id, Application.user_id == current_user.id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    allowed_fields = ["role_title", "status", "notes", "job_url", "salary_min", "salary_max"]
    for key, value in data.items():
        if key in allowed_fields:
            setattr(app, key, value)
    db.commit()
    db.refresh(app)
    return {"id": app.id, "role_title": app.role_title, "status": app.status}


@router.delete("/{application_id}", status_code=204)
def delete_application(application_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    app = db.query(Application).filter(Application.id == application_id, Application.user_id == current_user.id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    db.delete(app)
    db.commit()