import asyncio
from fastapi import HTTPException
import serial
from app.config.settings import settings
from app.services.arduino_service import arduino_service


class CompuertaController:
    def __init__(self) -> None:
        self.estado_actual: str = "CERRADA"
        self.angulo_actual: int = settings.ANGULO_CERRADO

    def abrir(self) -> dict:
        try:
            arduino_service.enviar_comando("a")
            self.estado_actual = "ABIERTA"
            self.angulo_actual = settings.ANGULO_ABIERTO
            return {
                "status": True,
                "mensaje": "Orden de apertura enviada",
                "data": {
                    "estado": self.estado_actual,
                    "angulo": self.angulo_actual,
                },
                "error": None,
            }
        except serial.SerialException as exc:
            raise HTTPException(status_code=503, detail=f"Error de comunicacion serial: {exc}")

    def cerrar(self) -> dict:
        try:
            arduino_service.enviar_comando("c")
            self.estado_actual = "CERRADA"
            self.angulo_actual = settings.ANGULO_CERRADO
            return {
                "status": True,
                "mensaje": "Orden de cierre enviada",
                "data": {
                    "estado": self.estado_actual,
                    "angulo": self.angulo_actual,
                },
                "error": None,
            }
        except serial.SerialException as exc:
            raise HTTPException(status_code=503, detail=f"Error de comunicacion serial: {exc}")

    async def abrir_temporal(self, segundos: int) -> dict:
        try:
            arduino_service.enviar_comando("a")
            self.estado_actual = "ABIERTA"
            self.angulo_actual = settings.ANGULO_ABIERTO

            await asyncio.sleep(segundos)

            arduino_service.enviar_comando("c")
            self.estado_actual = "CERRADA"
            self.angulo_actual = settings.ANGULO_CERRADO

            return {
                "status": True,
                "mensaje": f"Compuerta abierta durante {segundos} segundos y cerrada automaticamente",
                "data": {
                    "estado": self.estado_actual,
                    "angulo": self.angulo_actual,
                    "tiempo_abierta_seg": segundos,
                },
                "error": None,
            }
        except serial.SerialException as exc:
            raise HTTPException(status_code=503, detail=f"Error de comunicacion serial: {exc}")

    def obtener_estado(self) -> dict:
        return {
            "status": True,
            "mensaje": "Ultimo estado registrado por la API",
            "data": {
                "estado": self.estado_actual,
                "angulo": self.angulo_actual,
            },
            "error": None,
        }


compuerta_controller = CompuertaController()