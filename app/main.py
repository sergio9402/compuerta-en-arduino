from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.compuerta_routes import router as compuerta_router
from app.services.arduino_service import arduino_service


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
    arduino_service.cerrar()


app = FastAPI(title="Control Compuerta API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(compuerta_router)