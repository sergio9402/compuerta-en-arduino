import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { History } from "lucide-react-native";

const DOT_COLORS = {
  open: "#42D392",
  close: "#FF6262",
  timer: "#38DDF2",
  cancel: "#F5A623",
};

export function HistoryCard({ events }) {
  return (
    <View style={styles.historyCard}>
      <View style={styles.sectionHeader}>
        <History size={19} color="#AABBD1" />
        <Text style={styles.sectionTitle}>HISTORIAL DE EVENTOS</Text>
      </View>

      {events.length === 0 ? (
        <Text style={styles.emptyText}>Todavía no hay eventos registrados.</Text>
      ) : (
        events.map((event) => (
          <View key={event.id} style={styles.event}>
            <View
              style={[
                styles.eventDot,
                { backgroundColor: DOT_COLORS[event.type] || "#F5A623" },
              ]}
            />
            <View style={styles.eventInfo}>
              <Text style={styles.eventTime}>{event.time}</Text>
              <Text style={styles.eventMessage}>{event.message}</Text>
            </View>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  historyCard: { backgroundColor: "#202D41", borderColor: "#354B67", borderWidth: 1, borderRadius: 15, padding: 15, marginTop: 15 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 9, marginBottom: 15 },
  sectionTitle: { color: "#EAF2FF", fontSize: 14, fontWeight: "800", letterSpacing: 0.4 },
  event: { flexDirection: "row", gap: 12, marginBottom: 14 },
  eventDot: { width: 9, height: 9, borderRadius: 10, marginTop: 5 },
  eventInfo: { flex: 1 },
  eventTime: { color: "#8FA4BD", fontSize: 11, marginBottom: 3 },
  eventMessage: { color: "#EAF2FF", fontSize: 13 },
  emptyText: { color: "#8FA4BD", fontSize: 13 },
});