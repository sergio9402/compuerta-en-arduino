from contextlib import asynccontextmanager
from fastapi import FastAPI
from app.routes.compuerta_routes import router as compuerta_router
from app.services.arduino_service import arduino_service


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
    arduino_service.cerrar()


app = FastAPI(title="Control Compuerta API", lifespan=lifespan)
app.include_router(compuerta_router)