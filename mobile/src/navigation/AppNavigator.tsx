import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Platform, StyleSheet, View } from 'react-native';
import { Colors } from '../theme/colors';
import { DashboardScreen } from '../screens/DashboardScreen';
import { SavedScreen } from '../screens/SavedScreen';
import { LearnScreen } from '../screens/LearnScreen';
import { QuizScreen } from '../screens/QuizScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

export type RootTabParamList = {
  Dashboard: undefined;
  Saved: undefined;
  Learn: undefined;
  Quiz: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

const tabConfig: Record<
  keyof RootTabParamList,
  { activeIcon: IoniconName; inactiveIcon: IoniconName; label: string }
> = {
  Dashboard: {
    activeIcon: 'home',
    inactiveIcon: 'home-outline',
    label: 'Home',
  },
  Saved: {
    activeIcon: 'bookmark',
    inactiveIcon: 'bookmark-outline',
    label: 'Saved',
  },
  Learn: {
    activeIcon: 'book',
    inactiveIcon: 'book-outline',
    label: 'Learn',
  },
  Quiz: {
    activeIcon: 'trophy',
    inactiveIcon: 'trophy-outline',
    label: 'Quiz',
  },
  Settings: {
    activeIcon: 'person',
    inactiveIcon: 'person-outline',
    label: 'Profile',
  },
};

export function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const config = tabConfig[route.name as keyof RootTabParamList];
        return {
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: Colors.tabBarActive,
          tabBarInactiveTintColor: Colors.tabBarInactive,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarItemStyle: styles.tabBarItem,
          tabBarIcon: ({ focused, color, size }) => (
            <View style={focused ? styles.activeIconWrapper : undefined}>
              <Ionicons
                name={focused ? config.activeIcon : config.inactiveIcon}
                size={size}
                color={color}
              />
            </View>
          ),
          tabBarLabel: config.label,
        };
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Saved" component={SavedScreen} />
      <Tab.Screen name="Learn" component={LearnScreen} />
      <Tab.Screen name="Quiz" component={QuizScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.tabBar,
    borderTopWidth: 0,
    height: Platform.OS === 'ios' ? 84 : 64,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 16,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  tabBarItem: {
    paddingTop: 4,
  },
  activeIconWrapper: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 10,
    padding: 4,
  },
});
