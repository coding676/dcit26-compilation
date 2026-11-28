import 'react-native-gesture-handler';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  createDrawerNavigator,
  DrawerToggleButton,
} from '@react-navigation/drawer';
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function ActionButton({ title, onPress }) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
    
        <ActionButton
          title="GO TO PROFILE"
          onPress={() => navigation.navigate('Profile')}
        />
      </View>
    </View>
  );
}
function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <ActionButton
          title="GO BACK TO HOME"
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
}
function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
          title="GO TO HOME"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </View>
  );
}
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerTintColor: '#1f2937',
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerLeft: () => <DrawerToggleButton tintColor="#1f2937" />,
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Stack.Navigator>
  );
}
function AboutStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerTintColor: '#1f2937',
      }}
    >
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          headerLeft: () => <DrawerToggleButton tintColor="#1f2937" />,
        }}
      />
    </Stack.Navigator>
  );
}
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
          drawerActiveBackgroundColor: '#dbeafe',
          drawerActiveTintColor: '#1d4ed8',
          drawerInactiveTintColor: '#374151',
          drawerLabelStyle: styles.drawerLabel,
        }}
      >
        <Drawer.Screen
          name="Home"
          component={HomeStack}
        />

        <Drawer.Screen
          name="About"
          component={AboutStack}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 28,
    paddingHorizontal: 22,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 11,
    paddingHorizontal: 20,
    borderRadius: 6,
    minWidth: 160,
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  header: {
    backgroundColor: '#ffffff',
    elevation: 2,
    shadowOpacity: 0.06,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
  },
  drawerLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
});