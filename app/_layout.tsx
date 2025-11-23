import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#0277bd' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen 
        name="patients" 
        options={{ 
          title: 'Patients',
          headerBackVisible: false 
        }} 
      />
      
      <Stack.Screen name="add-patient" options={{ title: 'Add Patient' }} />
    </Stack>
  );
}