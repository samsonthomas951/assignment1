import React from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function AddPatientScreen() {
  return (
    <View style={styles.formContainer}>
      <Text style={styles.header}>Add Patient</Text>
      
      <Text style={styles.label}>Patient Full Name</Text>
      <TextInput style={styles.input} placeholder="e.g. John Doe" />
      
      <Text style={styles.label}>Age / Notes</Text>
      <TextInput style={styles.input} placeholder="e.g. 45, diabetic" />
      
      <Text style={styles.label}>Condition / Ward</Text>
      <TextInput style={styles.input} placeholder="e.g. Recovery / Ward B" />

      <Button 
        title="[ - ] Scan Wristband (QR)" 
        color="#555"
        onPress={() => Alert.alert("Hardware Integration", "The feature will scan patient wristbands / QR codes when fully built.")}
      />
      
      <View style={{marginTop: 20}}>
        <Button 
          title="Save to Roster" 
          color="#0277bd" 
          onPress={() => Alert.alert("Data Flow", "The finall app will be used to POST the JSON object to the backend database. Currently, no data is saved.") } 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#0b5fa5' },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 5, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15, fontSize: 16 },
});
