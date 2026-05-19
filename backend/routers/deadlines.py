from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from datetime import date
from database import get_db

router = APIRouter()


class DeadlineCreate(BaseModel):
    case_id: str
    title: str
    due_date: date
    notes: Optional[str] = None


class DeadlineUpdate(BaseModel):
    title: Optional[str] = None
    due_date: Optional[date] = None
    notes: Optional[str] = None


@router.get("/")
def list_deadlines(firm_id: str):
    db = get_db()
    result = (
        db.table("deadlines")
        .select("*, cases(name, client_name, firm_id)")
        .is_("completed_at", "null")
        .order("due_date")
        .execute()
    )
    return [d for d in result.data if d["cases"]["firm_id"] == firm_id]


@router.get("/case/{case_id}")
def list_deadlines_by_case(case_id: str):
    db = get_db()
    result = db.table("deadlines").select("*").eq("case_id", case_id).order("due_date").execute()
    return result.data


@router.post("/")
def create_deadline(deadline: DeadlineCreate):
    db = get_db()
    data = deadline.model_dump()
    data["due_date"] = data["due_date"].isoformat()
    result = db.table("deadlines").insert(data).execute()
    return result.data[0]


@router.patch("/{deadline_id}/complete")
def complete_deadline(deadline_id: str):
    from datetime import datetime
    db = get_db()
    result = db.table("deadlines").update({"completed_at": datetime.utcnow().isoformat()}).eq("id", deadline_id).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Deadline not found")
    return result.data[0]


@router.delete("/{deadline_id}")
def delete_deadline(deadline_id: str):
    db = get_db()
    db.table("deadlines").delete().eq("id", deadline_id).execute()
    return {"ok": True}
