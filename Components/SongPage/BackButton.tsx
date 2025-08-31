import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function BackButton() {
  const insets = useSafeAreaInsets();
  return (
    <TouchableOpacity
      style={{
        ...styles.container,
        top: insets.top + 10,
        left: insets.left + 10,
      }}
      onPress={() => {
        router.push("/");
      }}
      activeOpacity={0.8}
    >
      <View style={styles.innerContainer}>
        <Ionicons name="chevron-back-outline" size={24} color="white" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    height: 36,
    width: 36,
    borderWidth: 2,
    borderColor: "rgba(0, 0, 0, 0.13)",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 2,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.13,
    shadowRadius: 1,
    elevation: 1, // 安卓阴影效果
  },
  innerContainer: {
    height: "100%",
    width: "100%",
    backgroundColor: "#ff3b72",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
});
