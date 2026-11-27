import { useState, useEffect } from "react";
import { compuertaService } from "../services/compuertaService";
import { TIMER_LIMITS } from "../config/api";

export function useCompuerta() {
  const [isOpen, setIsOpen] = useState(false);
  const [seconds, setSeconds] = useState(TIMER_LIMITS.DEFAULT);
  const [remaining, setRemaining] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(true);
  const [events, setEvents] = useState([]);

  function addEvent(message, type) {
    const time = new Date().toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setEvents((prev) => [
      { id: Date.now() + Math.random(), time, message, type },
      ...prev,
    ]);
  }

  useEffect(() => {
    if (!timerActive) return;

    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerActive(false);
          setIsOpen(false);
          addEvent("Cierre automático programado", "close");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerActive]);

  async function openGate() {
    if (isOpen || loading) return;
    setLoading(true);
    try {
      await compuertaService.abrir();
      setConnected(true);
      setIsOpen(true);
      setTimerActive(false);
      setRemaining(0);
      addEvent("Apertura manual", "open");
    } catch (error) {
      setConnected(false);
      addEvent(`Error: ${error.message}`, "cancel");
    } finally {
      setLoading(false);
    }
  }

  async function closeGate() {
    if (!isOpen || loading) return;
    setLoading(true);
    try {
      await compuertaService.cerrar();
      setConnected(true);
      setIsOpen(false);
      setTimerActive(false);
      setRemaining(0);
      addEvent("Cierre manual", "close");
    } catch (error) {
      setConnected(false);
      addEvent(`Error: ${error.message}`, "cancel");
    } finally {
      setLoading(false);
    }
  }

  async function openWithTimer() {
    if (loading) return;
    setLoading(true);
    try {
      await compuertaService.abrirTemporal(seconds);
      setConnected(true);
      setIsOpen(true);
      setRemaining(seconds);
      setTimerActive(true);
      addEvent(`Apertura con temporizador (${seconds} segundos)`, "timer");
    } catch (error) {
      setConnected(false);
      addEvent(`Error: ${error.message}`, "cancel");
    } finally {
      setLoading(false);
    }
  }

  async function cancelTimer() {
    if (loading) return;
    setLoading(true);
    try {
      await compuertaService.cerrar();
      setConnected(true);
      setTimerActive(false);
      setRemaining(0);
      setIsOpen(false);
      addEvent("Temporizador cancelado (compuerta cerrada)", "cancel");
    } catch (error) {
      setConnected(false);
      addEvent(`Error: ${error.message}`, "cancel");
    } finally {
      setLoading(false);
    }
  }

  function adjustTime(delta) {
    setSeconds((prev) =>
      Math.max(TIMER_LIMITS.MIN, Math.min(TIMER_LIMITS.MAX, prev + delta))
    );
  }

  return {
    isOpen,
    seconds,
    remaining,
    timerActive,
    loading,
    connected,
    events,
    openGate,
    closeGate,
    openWithTimer,
    cancelTimer,
    adjustTime,
  };
}