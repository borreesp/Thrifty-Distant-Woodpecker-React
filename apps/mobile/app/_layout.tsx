import React from "react";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AppHeader, Screen } from "@thrifty/ui";

export default function RootLayout() {
  return (
    <Screen className="pt-4">
      <AppHeader />
      <Slot />
      <StatusBar style="light" />
    </Screen>
  );
}
