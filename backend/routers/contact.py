from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db
from models import ContactMessage
from schemas import ContactCreate, ContactResponse

router = APIRouter(prefix="/api/contact", tags=["contact"])


@router.post("", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
async def submit_contact(req: ContactCreate, db: AsyncSession = Depends(get_db)):
    msg = ContactMessage(**req.model_dump())
    db.add(msg)
    await db.commit()
    await db.refresh(msg)
    return msg
