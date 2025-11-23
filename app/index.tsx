import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();
  // visits the patients screen after half a second.
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/patients' as any);
    }, 500);
    
    return () => clearTimeout(timer); // clean to avoid memory leakages.
  }, [router]);
  
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={{fontSize: 80}}>🩺</Text>
        <Text style={styles.title}>Hospital Manager</Text>
        <Text style={styles.subtitle}>Manage patients. Keep care on schedule.</Text>
      </View>

      <Text style={styles.prototypeNote}>* Prototype Build v0.1 *</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#eef7fb' },
  logoContainer: { alignItems: 'center', marginBottom: 50 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#0b5fa5' },
  subtitle: { fontSize: 16, color: '#555', marginTop: 10 },
  buttonContainer: { width: '80%' },
  prototypeNote: { position: 'absolute', bottom: 30, color: '#aaa', fontSize: 12 },
});
