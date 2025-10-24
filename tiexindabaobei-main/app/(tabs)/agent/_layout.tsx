import React from 'react';
import { Stack } from 'expo-router';

export default function AgentStackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="menu" options={{ presentation: 'transparentModal', animation: 'none' }} />
      <Stack.Screen name="create" />
      <Stack.Screen name="create-form" />
      <Stack.Screen name="chat" />
    </Stack>
  );
}


