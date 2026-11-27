import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";

export function TimerCircle({ remaining, seconds, timerActive }) {
  const formattedTime = `00:${String(remaining).padStart(2, "0")}`;
  const dashArray = `${408 * (timerActive ? remaining / seconds : 0)} 408`;

  return (
    <View style={styles.timerContainer}>
      <Text style={styles.smallTitle}>TIEMPO ABIERTA</Text>
      <View style={styles.timerCircle}>
        <Svg width="155" height="155" viewBox="0 0 155 155">
          <Circle cx="77.5" cy="77.5" r="65" stroke="#493D2B" strokeWidth="8" fill="none" />
          <Circle
            cx="77.5"
            cy="77.5"
            r="65"
            stroke="#F5A623"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={dashArray}
            rotation="-90"
            originX="77.5"
            originY="77.5"
          />
        </Svg>
        <View style={styles.timerCenter}>
          <Text style={styles.timerValue}>{formattedTime}</Text>
          <Text style={styles.timerCaption}>
            {timerActive ? "CUENTA REGRESIVA" : "SIN ACTIVIDAD"}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  timerContainer: { flex: 1, minWidth: 180, alignItems: "center", marginTop: 12 },
  smallTitle: { color: "#C6D4E7", fontSize: 12, fontWeight: "800", letterSpacing: 1, marginBottom: 10 },
  timerCircle: { position: "relative", alignItems: "center", justifyContent: "center" },
  timerCenter: { position: "absolute", alignItems: "center" },
  timerValue: { color: "#F5A623", fontSize: 29, fontWeight: "800" },
  timerCaption: { color: "#9CAFC5", fontSize: 8, marginTop: 4 },
});