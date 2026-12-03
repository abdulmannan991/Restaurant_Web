import os
from urllib.parse import urlparse, parse_qs
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import DeclarativeBase
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

# Configure engine based on database type
if DATABASE_URL.startswith("sqlite"):
    engine = create_async_engine(
        DATABASE_URL,
        echo=False,
        connect_args={"check_same_thread": False}
    )
elif DATABASE_URL.startswith("postgresql+asyncpg"):
    # For PostgreSQL with asyncpg, parse SSL settings from URL
    parsed = urlparse(DATABASE_URL)
    query_params = parse_qs(parsed.query)
    
    # Build connect_args based on SSL mode
    connect_args = {}
    ssl_mode = query_params.get('sslmode', ['prefer'])[0]
    
    if ssl_mode == 'require':
        connect_args = {"ssl": True}
    elif ssl_mode == 'verify-full':
        connect_args = {"ssl": True}
    elif ssl_mode == 'disable':
        connect_args = {}
    else:
        connect_args = {"ssl": True}
    
    # Remove sslmode from URL as asyncpg handles it differently
    # Reconstruct URL without sslmode
    base_url = f"{parsed.scheme}://{parsed.netloc}{parsed.path}"
    remaining_params = {k: v for k, v in query_params.items() if k != 'sslmode'}
    if remaining_params:
        query_string = "&".join(f"{k}={v[0]}" for k, v in remaining_params.items())
        engine = create_async_engine(
            f"{base_url}?{query_string}",
            echo=False,
            connect_args=connect_args
        )
    else:
        engine = create_async_engine(
            base_url,
            echo=False,
            connect_args=connect_args
        )
else:
    engine = create_async_engine(
        DATABASE_URL,
        echo=False,
        connect_args={"ssl": True}
    )

async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


async def get_db():
    async with async_session() as session:
        yield session
