from fastapi import APIRouter, Query
from app.controllers.compuerta_controller import compuerta_controller

router = APIRouter(prefix="/api/compuerta", tags=["Compuerta"])


@router.post("/abrir")
def abrir_compuerta():
    return compuerta_controller.abrir()


@router.post("/cerrar")
def cerrar_compuerta():
    return compuerta_controller.cerrar()


@router.post("/abrir-temporal")
async def abrir_compuerta_temporal(
    segundos: int = Query(default=5, ge=1, le=60, description="Tiempo en segundos que permanecera abierta")
):
    return await compuerta_controller.abrir_temporal(segundos)


@router.get("/estado")
def estado_compuerta():
    return compuerta_controller.obtener_estado()