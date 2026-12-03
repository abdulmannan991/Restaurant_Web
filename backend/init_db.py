"""
Database Initialization Script
Run this to create tables and seed initial data.
Usage: python init_db.py
"""
import os
import asyncio
from dotenv import load_dotenv

load_dotenv()

from database import engine, async_session, Base
from models import User, MenuItem
from auth import hash_password

SEED_MENU_ITEMS = [
    {
        "name": "Truffle Ribeye Steak",
        "price": 42.00,
        "category": "Main Course",
        "rating": 4.9,
        "image": "https://images.squarespace-cdn.com/content/v1/633c0925cc2c4f693f34d17e/1673437352253-NLI4268AQ7SPHVQIYB5G/E59402B9-0119-4E12-BBEA-A5E1BA97B66A.jpeg",
        "description": "Premium aged ribeye drizzled with Italian black truffle oil and served with roasted seasonal vegetables.",
    },
    {
        "name": "Salmon Carpaccio",
        "price": 24.50,
        "category": "Appetizers",
        "rating": 4.7,
        "image": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800",
        "description": "Thinly sliced wild-caught salmon with capers, lemon zest, and premium extra virgin olive oil.",
    },
    {
        "name": "Gourmet Lobster Mac",
        "price": 34.00,
        "category": "Main Course",
        "rating": 4.8,
        "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800",
        "description": "Fresh Maine lobster tossed in a five-cheese blend and topped with herb breadcrumbs.",
    },
    {
        "name": "Vanilla Bean Panna Cotta",
        "price": 12.00,
        "category": "Desserts",
        "rating": 4.9,
        "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800",
        "description": "Silky smooth panna cotta infused with Madagascar vanilla beans, served with berry coulis.",
    },
    {
        "name": "Saffron Risotto",
        "price": 28.00,
        "category": "Main Course",
        "rating": 4.6,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMJlqSLnhTHil5t3WTdS1SAbN_hf3gANMiGQ&s",
        "description": "Creamy Arborio rice slow-cooked with Persian saffron and topped with parmesan crisps.",
    },
    {
        "name": "Signature Old Fashioned",
        "price": 16.00,
        "category": "Beverages",
        "rating": 5.0,
        "image": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
        "description": "A classic cocktail with a modern twist, using barrel-aged bourbon and house-made bitters.",
    },
]


async def init_database():
    print("🔧 Connecting to database...")
    
    async with engine.begin() as conn:
        print("📦 Creating tables...")
        await conn.run_sync(Base.metadata.create_all)
        print("✅ Tables created successfully!")

    async with async_session() as session:
        from sqlalchemy import select
        
        # Seed admin user if not exists
        admin_email = os.getenv("ADMIN_EMAIL", "admin@gmail.com")
        admin_password = os.getenv("ADMIN_PASSWORD", "admin1234")

        result = await session.execute(select(User).where(User.email == admin_email))
        admin = result.scalar_one_or_none()

        if not admin:
            admin = User(
                email=admin_email,
                password_hash=hash_password(admin_password),
                name="Admin",
                role="admin",
            )
            session.add(admin)
            await session.commit()
            print(f"✅ Admin user created: {admin_email}")
        else:
            print("ℹ️  Admin user already exists")

        # Seed menu items if table is empty
        result = await session.execute(select(MenuItem))
        existing_items = result.scalars().all()

        if not existing_items:
            for item_data in SEED_MENU_ITEMS:
                session.add(MenuItem(**item_data))
            await session.commit()
            print(f"✅ Seeded {len(SEED_MENU_ITEMS)} menu items")
        else:
            print(f"ℹ️  Menu items already exist ({len(existing_items)} items)")

    print("\n🎉 Database initialization complete!")


if __name__ == "__main__":
    try:
        asyncio.run(init_database())
    except Exception as e:
        print(f"\n❌ Error: {e}")
        print("\n💡 Check your .env file and database connection")
        import traceback
        traceback.print_exc()
