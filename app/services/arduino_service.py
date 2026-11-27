import time
import serial
from app.config.settings import settings


class ArduinoService:
    def __init__(self, puerto: str = settings.PUERTO_SERIAL, baudios: int = settings.BAUDIOS, timeout: float = settings.TIMEOUT_SERIAL):
        self.puerto = puerto
        self.baudios = baudios
        self.timeout = timeout
        self._conexion: serial.Serial | None = None

    def conectar(self) -> serial.Serial:
        if self._conexion is None or not self._conexion.is_open:
            self._conexion = serial.Serial(self.puerto, self.baudios, timeout=self.timeout)
            time.sleep(2)
        return self._conexion

    def enviar_comando(self, comando: str) -> str:
        conexion = self.conectar()
        conexion.reset_input_buffer()
        conexion.write(comando.encode("utf-8"))
        respuesta = conexion.readline().decode("utf-8", errors="ignore").strip()
        return respuesta

    def cerrar(self) -> None:
        if self._conexion is not None and self._conexion.is_open:
            self._conexion.close()
            self._conexion = None


arduino_service = ArduinoService()