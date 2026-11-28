import 'react-native-gesture-handler';
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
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
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchRandomUser = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('https://randomuser.me/api');
      const data = await response.json();
      if (data && data.results && data.results.length > 0) {
        setUser(data.results[0]);
      }
    } catch (error) {
      console.error('Error fetching random user:', error);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchRandomUser();
  }, [fetchRandomUser]);

  const fullName = user ? `${user.name.first} ${user.name.last}` : '';

  return (
    <View style={styles.homeContainer}>
      {loading && !user ? (
        <ActivityIndicator size="large" color="#2563eb" />
      ) : user ? (
        <View style={styles.homeCard}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Profile', { user })}
            style={styles.avatarWrapper}
          >
            <Image
              source={{ uri: user.picture.large }}
              style={styles.homeAvatar}
            />
          </TouchableOpacity>

          <Text style={styles.homeName}>{fullName}</Text>
          <Text style={styles.homeSubtitle}>
            {user.location.city}, {user.location.country}
          </Text>

          <TouchableOpacity
            style={[styles.randomButton, loading && styles.buttonDisabled]}
            activeOpacity={0.8}
            onPress={fetchRandomUser}
            disabled={loading}
          >
            <Text style={styles.randomButtonText}>
              {loading ? 'LOADING...' : 'RANDOM USER'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.homeCard}>
          <Text style={styles.errorText}>Failed to load user.</Text>
          <TouchableOpacity
            style={styles.randomButton}
            onPress={fetchRandomUser}
          >
            <Text style={styles.randomButtonText}>RETRY</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
function ProfileScreen({ route }) {
  const { user } = route.params;
  const titledFullName = `${user.name.title} ${user.name.first} ${user.name.last}`;
  const fullName = `${user.name.first} ${user.name.last}`;
  const address = `${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.country}`;
  const birthday = new Date(user.dob.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const dateRegistered = new Date(user.registered.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const aboutSummary = `${fullName} is a ${user.dob.age}-year-old ${user.gender} from ${user.location.city}, ${user.location.country}.`;

  return (
    <ScrollView
      style={styles.profileContainer}
      contentContainerStyle={styles.profileContent}
    >
      <View style={styles.profileHeroCard}>
        <Image
          source={{ uri: user.picture.large }}
          style={styles.profileAvatar}
        />
        <Text style={styles.profileName}>{titledFullName}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>@{user.login.username}</Text>
        </View>
      </View>


      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.divider} />
        <Text style={styles.bioText}>{aboutSummary}</Text>
        <View style={styles.row}>
          <Text style={styles.detailLabel}>Age</Text>
          <Text style={styles.detailValue}>{user.dob.age}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.detailLabel}>Birthday</Text>
          <Text style={styles.detailValue}>{birthday}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.detailLabel}>Gender</Text>
          <Text style={styles.detailValue}>{user.gender}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.detailLabel}>Address</Text>
          <Text style={styles.detailValue}>{address}</Text>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Contact</Text>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.detailLabel}>Email</Text>
          <Text style={styles.detailValue}>{user.email}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.detailLabel}>Phone</Text>
          <Text style={styles.detailValue}>{user.phone}</Text>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Other</Text>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.detailLabel}>Date registered</Text>
          <Text style={styles.detailValue}>{dateRegistered}</Text>
        </View>
      </View>
    </ScrollView>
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
        name="Profile"
        component={ProfileScreen}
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
  homeContainer: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  homeCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingVertical: 26,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarWrapper: {
    alignItems: 'center',
    marginBottom: 14,
  },
  homeAvatar: {
    width: 156,
    height: 156,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
    borderWidth: 2,
    borderColor: '#bfdbfe',
  },
  homeName: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0f172a',
  },
  homeSubtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
    marginBottom: 18,
  },
  randomButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 11,
    paddingHorizontal: 20,
    borderRadius: 8,
    elevation: 2,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  randomButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  errorText: {
    fontSize: 14,
    color: '#dc2626',
    marginBottom: 12,
  },
  profileContainer: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  profileContent: {
    padding: 16,
    gap: 14,
  },
  profileHeroCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  profileAvatar: {
    width: 136,
    height: 136,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
    borderWidth: 2,
    borderColor: '#bfdbfe',
    marginBottom: 12,
  },
  profileName: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
  },
  badge: {
    marginTop: 8,
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1d4ed8',
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e293b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 10,
  },
  bioText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 20,
    marginBottom: 12,
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 5,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    width: 110,
  },
  detailValue: {
    fontSize: 13,
    color: '#0f172a',
    flex: 1,
    textAlign: 'right',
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
