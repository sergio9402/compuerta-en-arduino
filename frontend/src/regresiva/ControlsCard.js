import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LockKeyhole, Timer, Plus, Minus, Play, RotateCcw } from "lucide-react-native";
import { TIMER_LIMITS } from "../config/api";

export function ControlsCard({
  isOpen,
  loading,
  seconds,
  timerActive,
  onOpen,
  onClose,
  onOpenTimer,
  onCancelTimer,
  onAdjustTime,
}) {
  return (
    <View style={styles.controlsCard}>
      <View style={styles.sectionHeader}>
        <LockKeyhole size={18} color="#AABBD1" />
        <Text style={styles.sectionTitle}>CONTROLES Y CONFIGURACIÓN</Text>
      </View>

      <View style={styles.buttonsRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={isOpen || loading}
          style={[styles.actionButton, styles.openButton, (isOpen || loading) && styles.disabledButton]}
          onPress={onOpen}
        >
          <Play size={19} color="#42D392" fill="#42D392" />
          <Text style={styles.openText}>ABRIR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          disabled={!isOpen || loading}
          style={[styles.actionButton, styles.closeButton, (!isOpen || loading) && styles.disabledButton]}
          onPress={onClose}
        >
          <LockKeyhole size={19} color="#FFFFFF" />
          <Text style={styles.closeText}>CERRAR</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.timerControls}>
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={loading}
          style={[styles.timerButton, loading && styles.disabledButton]}
          onPress={onOpenTimer}
        >
          <Timer size={20} color="#38DDF2" />
          <Text style={styles.timerButtonText}>ABRIR CON TEMPORIZADOR</Text>
        </TouchableOpacity>

        <View style={styles.adjustContainer}>
          <Text style={styles.adjustTitle}>Ajustar tiempo</Text>
          <View style={styles.adjustRow}>
            <TouchableOpacity style={styles.adjustButton} onPress={() => onAdjustTime(-TIMER_LIMITS.STEP)}>
              <Minus size={17} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.secondsText}>{seconds}s</Text>
            <TouchableOpacity style={styles.adjustButton} onPress={() => onAdjustTime(TIMER_LIMITS.STEP)}>
              <Plus size={17} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {timerActive && (
        <TouchableOpacity style={styles.cancelButton} onPress={onCancelTimer}>
          <RotateCcw size={15} color="#FFB45E" />
          <Text style={styles.cancelText}>Cancelar temporizador</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  controlsCard: { backgroundColor: "#202D41", borderColor: "#354B67", borderWidth: 1, borderRadius: 15, padding: 15, marginTop: 15 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 9, marginBottom: 15 },
  sectionTitle: { color: "#EAF2FF", fontSize: 14, fontWeight: "800", letterSpacing: 0.4 },
  buttonsRow: { flexDirection: "row", gap: 10 },
  actionButton: { flex: 1, minHeight: 50, borderRadius: 10, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 9 },
  openButton: { backgroundColor: "#183B3A", borderColor: "#42D392", borderWidth: 1.5 },
  closeButton: { backgroundColor: "#E8493C", borderColor: "#FF7268", borderWidth: 1 },
  disabledButton: { opacity: 0.4 },
  openText: { color: "#42D392", fontSize: 13, fontWeight: "900" },
  closeText: { color: "#FFFFFF", fontSize: 13, fontWeight: "900" },
  timerControls: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 15, flexWrap: "wrap" },
  timerButton: { flex: 1, minWidth: 190, minHeight: 50, borderRadius: 10, borderColor: "#38DDF2", borderWidth: 1.5, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 9, paddingHorizontal: 8 },
  timerButtonText: { color: "#38DDF2", fontSize: 11, fontWeight: "900" },
  adjustContainer: { alignItems: "center", minWidth: 125 },
  adjustTitle: { color: "#DCE6F2", fontSize: 11, marginBottom: 7 },
  adjustRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  adjustButton: { width: 33, height: 33, backgroundColor: "#29384D", borderColor: "#43536A", borderWidth: 1, borderRadius: 8, justifyContent: "center", alignItems: "center" },
  secondsText: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  cancelButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, marginTop: 14 },
  cancelText: { color: "#FFB45E", fontSize: 12, fontWeight: "700" },
});