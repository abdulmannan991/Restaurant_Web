from fastapi import APIRouter

router = APIRouter(prefix="/api/categories", tags=["categories"])

CATEGORIES = ["All", "Appetizers", "Main Course", "Desserts", "Beverages"]


@router.get("")
async def list_categories() -> list[str]:
    return CATEGORIES
