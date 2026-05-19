import React from "react";

import {
  Tabs,
} from "expo-router";

import {
  Ionicons,
} from "@expo/vector-icons";

export default function Layout() {

  return (

    <Tabs

      screenOptions={{

        headerShown: false,

        tabBarStyle: {

          backgroundColor: "#052e2e",

          borderTopWidth: 0,

          height: 74,

          paddingBottom: 10,

          paddingTop: 10,
        },

        tabBarActiveTintColor:
          "#22c55e",

        tabBarInactiveTintColor:
          "#94a3b8",

        tabBarLabelStyle: {

          fontSize: 12,

          fontWeight: "700",
        },
      }}
    >

      {/* HOME */}

      <Tabs.Screen
        name="dashboard"

        options={{

          title: "Home",

          tabBarIcon: ({
            color,
          }) => (

            <Ionicons
              name="home"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* ANALYSIS */}

      <Tabs.Screen
        name="analysis"

        options={{

          title: "Analysis",

          tabBarIcon: ({
            color,
          }) => (

            <Ionicons
              name="leaf"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* AI */}

      <Tabs.Screen
        name="assistant"

        options={{

          title: "AI",

          tabBarIcon: ({
            color,
          }) => (

            <Ionicons
              name="sparkles"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* MARKETPLACE */}

      <Tabs.Screen
        name="marketplace"

        options={{

          title: "Market",

          tabBarIcon: ({
            color,
          }) => (

            <Ionicons
              name="cart"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* PROFILE */}

      <Tabs.Screen
        name="profile"

        options={{

          title: "Profile",

          tabBarIcon: ({
            color,
          }) => (

            <Ionicons
              name="person"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* INTERNAL FLOW PAGES */}

      <Tabs.Screen
        name="carbon-impact"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="reports"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="satellite-intelligence"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="schemes"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="menu"

        options={{
          href: null,
        }}
      />

      {/* SUPPORT PAGES */}

      <Tabs.Screen
        name="carbon-calculator"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="carbon-certificate"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="carbon-guide"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="community-feedback"

        options={{
          href: null,
        }}
      />

      {/* HIDE EXTRA UNUSED PAGES */}

      <Tabs.Screen
        name="analytics"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="buy-credits"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="field"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="impact-dashboard"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="map"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="progress"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="project-details"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="weather"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="ai-recommendations"

        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="esg-marketplace"

        options={{
          href: null,
        }}
      />

    </Tabs>
  );
}