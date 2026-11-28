
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Keyboard
} from 'react-native';

export default function App() {
  const [itemText, setItemText] = useState('');
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (itemText.trim() === '') return;

    const newItem = {
      id: Date.now().toString(),
      text: itemText,
    };
    setItems([...items, newItem]);
    setItemText('');
    Keyboard.dismiss();
  };
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          placeholderTextColor="#888"
          value={itemText}
          onChangeText={setItemText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addItem}>
          <Text style={styles.addButtonText}>ADD</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.listItem}>
            <Text style={styles.numberText}>{index + 1}.</Text>
            <Text style={styles.listItemText}>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    height: 48,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#0096FF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 48,
  },
  addButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7FF',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  numberText: {
    color: '#0096FF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 12,
  },
  listItemText: {
    color: '#333333',
    fontSize: 16,
    flex: 1,
  },
});

