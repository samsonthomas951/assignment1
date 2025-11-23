import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const initialPatients = [
  { id: '1', name: 'Angela Ruiz', condition: 'Post-surgical monitoring', nextCheck: '6 hrs' },
  { id: '2', name: 'Martin Keller', condition: 'Chest pain evaluation', nextCheck: '2 hrs' },
  { id: '3', name: 'Priya Nanduri', condition: 'IV antibiotic therapy', nextCheck: '12 hrs' },
  { id: '4', name: 'Caleb Osei', condition: 'Blood pressure stabilization', nextCheck: '1 hr' },
  { id: '5', name: 'Hannah Lindgren', condition: 'Diabetes management', nextCheck: '8 hrs' },
  { id: '6', name: 'Rafael Monteiro', condition: 'Respiratory assessment', nextCheck: '4 hrs' }
];

export default function PatientsScreen() {
  const router = useRouter();
  
  const renderPatient = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => Alert.alert("Future Feature", "By tapping this, you will open to the detailed Patient dashboard with vitals and history.")}
    >
      <View>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardSubtitle}>{item.condition}</Text>
      </View>
      <Text style={styles.timeTag}>🕒 {item.nextCheck}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={initialPatients}
        renderItem={renderPatient}
        keyExtractor={item => item.id}
        contentContainerStyle={{padding: 20}}
      />
      
      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => router.push('add-patient' as any)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  listContainer: { flex: 1, backgroundColor: '#fff' },
  card: { 
    backgroundColor: '#f9f9f9', 
    padding: 15, 
    marginBottom: 15, 
    borderRadius: 10, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    elevation: 2
  },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  cardSubtitle: { fontSize: 14, color: '#666', fontStyle: 'italic' },
  timeTag: { backgroundColor: '#e8f4ff', padding: 5, borderRadius: 5, color: '#0277bd', fontSize: 12 },
  fab: { 
    position: 'absolute', 
    width: 60, 
    height: 60, 
    alignItems: 'center', 
    justifyContent: 'center', 
    right: 20, 
    bottom: 30, 
    backgroundColor: '#0277bd', 
    borderRadius: 30, 
    elevation: 8 
  },
  fabText: { fontSize: 30, color: '#fff' },
});
