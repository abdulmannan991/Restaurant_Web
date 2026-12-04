from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from database import get_db
from models import Order, OrderItem, MenuItem, User
from auth import get_current_user, get_optional_user, get_admin_user, hash_password
from schemas import OrderCreate, OrderResponse, OrderStatusUpdate

router = APIRouter(prefix="/api/orders", tags=["orders"])

GUEST_EMAIL = "guest@savoryandsage.local"


async def _get_or_create_guest_user(db: AsyncSession) -> User:
    result = await db.execute(select(User).where(User.email == GUEST_EMAIL))
    guest = result.scalar_one_or_none()
    if guest:
        return guest
    guest = User(
        email=GUEST_EMAIL,
        password_hash=hash_password("guest-system-account-disabled"),
        name="Guest",
        role="user",
    )
    db.add(guest)
    await db.commit()
    await db.refresh(guest)
    return guest


@router.get("", response_model=list[OrderResponse])
async def list_orders(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = select(Order).options(selectinload(Order.items)).order_by(Order.created_at.desc())

    if current_user.role != "admin":
        query = query.where(Order.user_id == current_user.id)

    result = await db.execute(query)
    return result.scalars().all()


@router.post("", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
async def create_order(
    req: OrderCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User | None = Depends(get_optional_user),
):
    if not req.items:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Order must have at least one item")

    # Validate table number for dine-in orders
    if req.service_type == "Dine-in" and not (req.table_number and req.table_number.strip()):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Table number is required for dine-in orders")

    # Validate delivery fields for online delivery
    if req.service_type == "Online Delivery" and (
        not req.delivery_name or not req.delivery_phone or not req.delivery_address
    ):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Delivery details are required")

    # Resolve authenticated user or system guest account
    order_user = current_user if current_user else await _get_or_create_guest_user(db)
    if current_user:
        display_name = current_user.name
    elif req.delivery_name:
        display_name = req.delivery_name.strip()
    elif req.guest_name and req.guest_name.strip():
        display_name = req.guest_name.strip()
    elif req.table_number and req.table_number.strip():
        display_name = f"Table #{req.table_number.strip()} Guest"
    else:
        display_name = "Walk-in Guest"

    # Fetch all referenced menu items
    menu_ids = [i.menu_item_id for i in req.items]
    result = await db.execute(select(MenuItem).where(MenuItem.id.in_(menu_ids)))
    menu_map = {item.id: item for item in result.scalars().all()}

    # Validate all items exist
    for item in req.items:
        if item.menu_item_id not in menu_map:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Menu item {item.menu_item_id} not found",
            )

    # Server-side total calculation
    subtotal = 0.0
    order_items = []
    for item in req.items:
        menu_item = menu_map[item.menu_item_id]
        price = menu_item.price
        discount = menu_item.discount
        final_price = price * (1 - discount / 100) if discount else price
        subtotal += final_price * item.quantity

        order_items.append(
            OrderItem(
                menu_item_id=menu_item.id,
                name=menu_item.name,
                quantity=item.quantity,
                price_at_time=menu_item.price,
                discount_at_time=menu_item.discount,
                image=menu_item.image,
            )
        )

    tax = subtotal * 0.1
    total = subtotal + tax

    order = Order(
        user_id=order_user.id,
        user_name=display_name,
        total=round(total, 2),
        status="pending",
        service_type=req.service_type,
        table_number=req.table_number,
        delivery_name=req.delivery_name,
        delivery_phone=req.delivery_phone,
        delivery_address=req.delivery_address,
        items=order_items,
    )

    db.add(order)
    await db.commit()
    await db.refresh(order)

    # Reload with items
    result = await db.execute(
        select(Order).options(selectinload(Order.items)).where(Order.id == order.id)
    )
    return result.scalar_one()


@router.patch("/{order_id}/status", response_model=OrderResponse)
async def update_order_status(
    order_id: str,
    req: OrderStatusUpdate,
    db: AsyncSession = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    result = await db.execute(
        select(Order).options(selectinload(Order.items)).where(Order.id == order_id)
    )
    order = result.scalar_one_or_none()
    if not order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")

    order.status = req.status
    await db.commit()
    await db.refresh(order)
    return order
