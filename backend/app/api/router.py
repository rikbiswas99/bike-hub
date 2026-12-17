"""Collects all route files in one place."""
from fastapi import APIRouter, Depends

from app.api.deps import get_current_user
from app.api.routes import auth, bikes, health

api_router = APIRouter()

# Public: anyone can call these (health check, register, login)
api_router.include_router(health.router)
api_router.include_router(auth.router)

# Protected: a valid login token is required for every bike route
api_router.include_router(bikes.router, dependencies=[Depends(get_current_user)])
# Later phases: listings, recommendations... (also protected)