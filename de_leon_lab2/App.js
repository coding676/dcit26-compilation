import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';


export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Student Profile</Text>
      <Text style={styles.label}>Name:</Text>
      <Text style={styles.value}>Michael De Leon</Text>
      <Text style={styles.label}>Age:</Text>
      <Text style={styles.value}>21</Text>
      <Text style={styles.label}>Course/Year/Section:</Text>
      <Text style={styles.value}>BS Computer Science, 3rd Year, Section 3-4</Text>

      <Text style={styles.label}>About Me:</Text>
      <Text style={styles.value}>
        I am really interested in networking and enjoy learning more about how computer networks work. 
        Aside from my studies, I also enjoy activities that help me balance my life, such as cycling and exploring different places.    
        These hobbies allow me to relax, discover new experiences, and enjoy life outside school.
      </Text>

      <Text style={styles.label}>Achievements:</Text>
      <Text style={styles.bullet}>- Climbed the 10th highest mountain in the Philippines </Text>
      <Text style={styles.bullet}>- Created both crossover and straight-through LAN cables in less than 10 minutes</Text>
      <Text style={styles.bullet}>- Hiked mountains without sleeping </Text>

      <Text style={styles.label}>Skills:</Text>
      <Text style={styles.bullet}>- Willing to Learn</Text>
      <Text style={styles.bullet}>- Problem-Solving</Text>
      <Text style={styles.bullet}>- Basic Computer Networking</Text>
      <Text style={styles.bullet}>- Endurance</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#ffffff',
    flexGrow: 1,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    marginTop:30,
    color: '#000000',
  },
  label: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 10,
  },
  value: {
    fontSize: 17,
    color: '#555555',
    marginBottom: 4,
  },
  bullet: {
    fontSize: 17,
    color: '#555555',
    marginLeft: 10,
    marginBottom: 2,
  },
});

