import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Wifi, WifiOff } from "lucide-react-native";

export function Header({ connected }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.brand}>GATECONTROL</Text>
        <Text style={styles.subtitle}>IoT CONTROL SYSTEM</Text>
      </View>

      <View style={styles.connection}>
        {connected ? (
          <Wifi size={17} color="#42D392" />
        ) : (
          <WifiOff size={17} color="#FF6262" />
        )}
        <View
          style={[
            styles.statusDot,
            { backgroundColor: connected ? "#42D392" : "#FF6262" },
          ]}
        />
        <Text style={styles.connectionText}>
          {connected ? "CONECTADO" : "DESCONECTADO"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  brand: {
    color: "#EAF2FF",
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: 2,
  },
  subtitle: {
    color: "#71869F",
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 3,
  },
  connection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#1C2938",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
  },
  statusDot: { width: 7, height: 7, borderRadius: 5 },
  connectionText: { color: "#DCE6F2", fontSize: 10, fontWeight: "800" },
});