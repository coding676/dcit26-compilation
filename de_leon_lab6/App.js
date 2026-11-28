import 'react-native-gesture-handler';
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  createDrawerNavigator,
  DrawerToggleButton,
} from '@react-navigation/drawer';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
function HomeScreen({ navigation }) {
  const [products] = useState([
    {
      key: '1',
      title: 'Xbox',
      rating: '5/5',
      description: 'lorem ipsum',
    },
    {
      key: '2',
      title: 'PS5',
      rating: '4/5',
      description: ' home video game console',
    },
    {
      key: '3',
      title: 'Nintendo Switch',
      rating: '5/5',
      description: 'hybrid video game console',
    },
  ]);
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.key}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemCard}
            activeOpacity={0.75}
            onPress={() => navigation.navigate('Product', { product: item })}
          >
            <Text style={styles.itemTitle}>{item.title}</Text>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingBadgeText}>{item.rating}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
function ProductScreen({ route }) {
  const { product } = route.params;
  
  return (
    <View style={styles.detailContainer}>
      <View style={styles.detailCard}>
        <View style={styles.detailHeaderRow}>
          <Text style={styles.productTitle}>{product.title}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingBadgeText}>{product.rating}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <Text style={styles.sectionLabel}>Description</Text>
        <Text style={styles.productDescription}>{product.description}</Text>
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
        headerTintColor: '#111827',
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerLeft: () => <DrawerToggleButton tintColor="#111827" />,
        }}
      />
      <Stack.Screen
        name="Product"
        component={ProductScreen}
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
        }}
      >
        <Drawer.Screen name="Home" component={HomeStack} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  listContent: {
    padding: 16,
    gap: 10,
  },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  ratingBadge: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  ratingBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1d4ed8',
  },
  detailContainer: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  detailCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  detailHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  productTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    flexShrink: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 14,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: '#6b7280',
    marginBottom: 6,
  },
  productDescription: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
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
});