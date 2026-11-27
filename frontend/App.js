import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, StatusBar } from "react-native";
import { useCompuerta } from "./src/hooks/useCompuerta";
import { Header } from "./src/control/components/Header";
import { GateIllustration } from "./src/control/components/GateIllustration";
import { TimerCircle } from "./src/control/components/TimerCircle";
import { ControlsCard } from "./src/regresiva/ControlsCard";
import { HistoryCard } from "./src/ajuste/HistoryCard";

export default function App() {
  const {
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
  } = useCompuerta();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0B1220" />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Header connected={connected} />

        <View style={styles.mainCard}>
          <View style={styles.topSection}>
            <View style={styles.gateContainer}>
              <Text style={styles.smallTitle}>ESTADO DE COMPUERTA</Text>
              <GateIllustration isOpen={isOpen} />
              <View style={styles.stateRow}>
                <View
                  style={[
                    styles.stateIndicator,
                    { backgroundColor: isOpen ? "#42D392" : "#FF6262" },
                  ]}
                />
                <Text style={[styles.stateText, { color: isOpen ? "#42D392" : "#FF6262" }]}>
                  {isOpen ? "ABIERTA" : "CERRADA"}
                </Text>
              </View>
            </View>

            <TimerCircle remaining={remaining} seconds={seconds} timerActive={timerActive} />
          </View>

          <ControlsCard
            isOpen={isOpen}
            loading={loading}
            seconds={seconds}
            timerActive={timerActive}
            onOpen={openGate}
            onClose={closeGate}
            onOpenTimer={openWithTimer}
            onCancelTimer={cancelTimer}
            onAdjustTime={adjustTime}
          />

          <HistoryCard events={events} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>GATECONTROL IoT</Text>
          <Text style={styles.footerSub}>SISTEMA DE CONTROL DE ACCESO</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B1220" },
  scroll: { flexGrow: 1, padding: 18, paddingBottom: 35, maxWidth: 900, width: "100%", alignSelf: "center" },
  mainCard: { backgroundColor: "#142033", borderColor: "#354B67", borderWidth: 1, borderRadius: 20, padding: 16 },
  topSection: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", paddingVertical: 12 },
  gateContainer: { flex: 1, minWidth: 210, alignItems: "center" },
  smallTitle: { color: "#C6D4E7", fontSize: 12, fontWeight: "800", letterSpacing: 1, marginBottom: 10 },
  stateRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8 },
  stateIndicator: { width: 9, height: 9, borderRadius: 10 },
  stateText: { fontSize: 17, fontWeight: "900" },
  footer: { alignItems: "center", marginTop: 25 },
  footerText: { color: "#7C91AB", fontSize: 12, fontWeight: "900", letterSpacing: 3 },
  footerSub: { color: "#52647D", fontSize: 9, letterSpacing: 2, marginTop: 5 },
});