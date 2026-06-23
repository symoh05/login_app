import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack 
        screenOptions={{ 
          headerShown: false,
          // Remove the fade animation to prevent white flash
          animation: 'none',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="home" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="network" />
        <Stack.Screen name="jobs" />
        <Stack.Screen name="messages" />
        <Stack.Screen name="notifications" />
      </Stack>
    </>
  );
}