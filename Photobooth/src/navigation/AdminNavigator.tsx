import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';

// Import screens (placeholders for now)
import AnalyticsScreen from '../features/admin/screens/AnalyticsScreen.tsx';
import PrinterManagementScreen from '../features/admin/screens/PrinterManagementScreen.tsx';
import InkLevelsScreen from '../features/admin/screens/InkLevelsScreen.tsx';
import TemplateManagementScreen from '../features/admin/screens/TemplateManagementScreen.tsx';
import ProfileScreen from '../features/auth/screens/ProfileScreen.tsx';

export type AdminTabParamList = {
    AnalyticsTab: undefined;
    PrinterTab: undefined;
    InkTab: undefined;
    TemplatesTab: undefined;
    ProfileTab: undefined;
};

export type AdminStackParamList = {
    Analytics: undefined;
    PrinterManagement: undefined;
    InkLevels: undefined;
    TemplateManagement: undefined;
    Profile: undefined;
};

const Tab = createBottomTabNavigator<AdminTabParamList>();
const Stack = createStackNavigator<AdminStackParamList>();

const AnalyticsStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="Analytics"
            component={AnalyticsScreen}
            options={{ title: 'Analytics Dashboard' }}
        />
    </Stack.Navigator>
);

const PrinterStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="PrinterManagement"
            component={PrinterManagementScreen}
            options={{ title: 'Printer Management' }}
        />
    </Stack.Navigator>
);

const InkStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="InkLevels"
            component={InkLevelsScreen}
            options={{ title: 'Ink Levels' }}
        />
    </Stack.Navigator>
);

const TemplateStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="TemplateManagement"
            component={TemplateManagementScreen}
            options={{ title: 'Template Management' }}
        />
    </Stack.Navigator>
);

const ProfileStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{ title: 'Profile' }}
        />
    </Stack.Navigator>
);

const AdminNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }: { route: any }) => ({
                tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => {
                    let iconName: string;

                    if (route.name === 'AnalyticsTab') {
                        iconName = focused ? 'stats-chart' : 'stats-chart-outline';
                    } else if (route.name === 'PrinterTab') {
                        iconName = focused ? 'print' : 'print-outline';
                    } else if (route.name === 'InkTab') {
                        iconName = focused ? 'water' : 'water-outline';
                    } else if (route.name === 'TemplatesTab') {
                        iconName = focused ? 'grid' : 'grid-outline';
                    } else {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#007AFF',
                tabBarInactiveTintColor: '#8E8E93',
                headerShown: false,
                tabBarStyle: {
                    paddingBottom: 5,
                    paddingTop: 5,
                    height: 60,
                },
            })}
        >
            <Tab.Screen
                name="AnalyticsTab"
                component={AnalyticsStack}
                options={{ tabBarLabel: 'Analytics' }}
            />
            <Tab.Screen
                name="PrinterTab"
                component={PrinterStack}
                options={{ tabBarLabel: 'Printers' }}
            />
            <Tab.Screen
                name="InkTab"
                component={InkStack}
                options={{ tabBarLabel: 'Ink Levels' }}
            />
            <Tab.Screen
                name="TemplatesTab"
                component={TemplateStack}
                options={{ tabBarLabel: 'Templates' }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileStack}
                options={{ tabBarLabel: 'Profile' }}
            />
        </Tab.Navigator>
    );
};

export default AdminNavigator;
