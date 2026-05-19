from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from database import get_db

router = APIRouter()


class CaseCreate(BaseModel):
    firm_id: str
    name: str
    client_name: Optional[str] = None


class CaseUpdate(BaseModel):
    name: Optional[str] = None
    client_name: Optional[str] = None
    status: Optional[str] = None


@router.get("/")
def list_cases(firm_id: str):
    db = get_db()
    result = db.table("cases").select("*").eq("firm_id", firm_id).eq("status", "active").order("created_at", desc=True).execute()
    return result.data


@router.post("/")
def create_case(case: CaseCreate):
    db = get_db()
    result = db.table("cases").insert(case.model_dump()).execute()
    return result.data[0]


@router.patch("/{case_id}")
def update_case(case_id: str, case: CaseUpdate):
    db = get_db()
    data = {k: v for k, v in case.model_dump().items() if v is not None}
    result = db.table("cases").update(data).eq("id", case_id).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Case not found")
    return result.data[0]


@router.delete("/{case_id}")
def delete_case(case_id: str):
    db = get_db()
    db.table("cases").update({"status": "archived"}).eq("id", case_id).execute()
    return {"ok": True}
