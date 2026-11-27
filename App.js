
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Switch,
  StatusBar,
  StyleSheet,
} from "react-native";

export default function App() {
  const [page, setPage] = useState("Movement");
  const [enabled, setEnabled] = useState({
    movement: false,
    dribble: false,
    ball: false,
    aim: false,
    shots: false,
    positioning: false,
    sound: true,
  });

  const toggle = (key) =>
    setEnabled((old) => ({ ...old, [key]: !old[key] }));

  const pages = ["Movement", "Training", "Visuals", "Settings"];

  const items = {
    Movement: [
      ["Movement Practice", "movement"],
      ["Speed Drill Timer", "dribble"],
      ["Pace Practice", "ball"],
      ["Positioning Trainer", "positioning"],
    ],
    Training: [
      ["Dribble Practice", "dribble"],
      ["Ball Control Trainer", "ball"],
      ["Aim Practice", "aim"],
      ["Shot Practice", "shots"],
    ],
    Visuals: [
      ["Practice Indicators", "aim"],
      ["Training Feedback", "positioning"],
      ["Sound Effects", "sound"],
    ],
    Settings: [
      ["Sound Effects", "sound"],
      ["Movement Practice", "movement"],
      ["Dribble Practice", "dribble"],
    ],
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#090909" />

      <View style={styles.header}>
        <Text style={styles.logo}>VRFS</Text>
        <Text style={styles.headerTitle}>
          VRFS | Practice Menu | {page}
        </Text>
        <Text style={styles.version}>QUEST 2 / QUEST 3 • V1.0</Text>
      </View>

      <View style={styles.tabs}>
        {pages.map((p) => (
          <Pressable
            key={p}
            onPress={() => setPage(p)}
            style={[styles.tab, page === p && styles.activeTab]}
          >
            <Text style={styles.tabText}>{p}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>
          {page.toUpperCase()} CONTROLS
        </Text>

        {items[page].map(([name, key]) => (
          <Pressable
            key={name}
            onPress={() => toggle(key)}
            style={[
              styles.menuButton,
              enabled[key] && styles.enabledButton,
            ]}
          >
            <Text style={styles.menuText}>{name}</Text>
            <View
              style={[
                styles.status,
                enabled[key] && styles.statusOn,
              ]}
            >
              <Text style={styles.statusText}>
                {enabled[key] ? "ON" : "OFF"}
              </Text>
            </View>
          </Pressable>
        ))}

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>PRACTICE STATUS</Text>
          <Text style={styles.infoText}>
            {Object.values(enabled).filter(Boolean).length} practice
            settings enabled
          </Text>
          <Text style={styles.infoSmall}>
            These controls are for this standalone practice interface.
            They do not modify VRFS gameplay.
          </Text>
        </View>

        <Pressable
          style={styles.resetButton}
          onPress={() =>
            setEnabled({
              movement: false,
              dribble: false,
              ball: false,
              aim: false,
              shots: false,
              positioning: false,
              sound: true,
            })
          }
        >
          <Text style={styles.resetText}>RESET SETTINGS</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>RASP-STYLE PRACTICE MENU</Text>
        <Text style={styles.footerText}>QUEST EDITION</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#101010",
  },
  header: {
    backgroundColor: "#080808",
    padding: 18,
    borderBottomWidth: 3,
    borderBottomColor: "#690909",
  },
  logo: {
    color: "#ff2929",
    fontSize: 29,
    fontWeight: "900",
    textAlign: "center",
  },
  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 5,
  },
  version: {
    color: "#999",
    textAlign: "center",
    fontSize: 10,
    marginTop: 7,
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#191919",
    padding: 5,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 4,
  },
  activeTab: {
    backgroundColor: "#a91616",
  },
  tabText: {
    color: "white",
    fontSize: 11,
    fontWeight: "bold",
  },
  content: {
    padding: 13,
    paddingBottom: 30,
  },
  sectionTitle: {
    color: "#ff4444",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 12,
    letterSpacing: 2,
  },
  menuButton: {
    minHeight: 70,
    backgroundColor: "#a81717",
    borderBottomWidth: 5,
    borderBottomColor: "#570707",
    marginBottom: 9,
    paddingHorizontal: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 5,
  },
  enabledButton: {
    backgroundColor: "#d02727",
    borderBottomColor: "#800b0b",
  },
  menuText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
  status: {
    backgroundColor: "#510909",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 4,
  },
  statusOn: {
    backgroundColor: "#202020",
  },
  statusText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },
  infoBox: {
    backgroundColor: "#1d1d1d",
    borderWidth: 1,
    borderColor: "#444",
    padding: 16,
    marginTop: 12,
    borderRadius: 5,
  },
  infoTitle: {
    color: "#ff4444",
    fontWeight: "bold",
    fontSize: 15,
  },
  infoText: {
    color: "white",
    marginTop: 8,
    fontSize: 14,
  },
  infoSmall: {
    color: "#aaa",
    fontSize: 11,
    marginTop: 8,
    lineHeight: 17,
  },
  resetButton: {
    backgroundColor: "#303030",
    padding: 17,
    marginTop: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#666",
  },
  resetText: {
    color: "white",
    fontWeight: "bold",
  },
  footer: {
    backgroundColor: "#080808",
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    color: "#888",
    fontSize: 9,
  },
});
