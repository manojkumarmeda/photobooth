import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';

// Import screens (placeholders for now)
import CameraScreen from '../features/camera/screens/CameraScreen.tsx';
import CollageSelectionScreen from '../features/collage/screens/CollageSelectionScreen.tsx';
import PrintQueueScreen from '../features/printer/screens/PrintQueueScreen.tsx';
import ProfileScreen from '../features/auth/screens/ProfileScreen.tsx';

export type OperatorTabParamList = {
    CameraTab: undefined;
    CollageTab: undefined;
    PrintTab: undefined;
    ProfileTab: undefined;
};

export type OperatorStackParamList = {
    Camera: undefined;
    CollageSelection: undefined;
    CollagePreview: { photos: string[]; templateId: string };
    PrintQueue: undefined;
    Profile: undefined;
};

const Tab = createBottomTabNavigator<OperatorTabParamList>();
const Stack = createStackNavigator<OperatorStackParamList>();

const CameraStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="Camera"
            component={CameraScreen}
            options={{ headerShown: false }}
        />
    </Stack.Navigator>
);

const CollageStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="CollageSelection"
            component={CollageSelectionScreen}
            options={{ title: 'Select Template' }}
        />
    </Stack.Navigator>
);

const PrintStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="PrintQueue"
            component={PrintQueueScreen}
            options={{ title: 'Print Queue' }}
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

const OperatorNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }: { route: any }) => ({
                tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => {
                    let iconName: string;

                    if (route.name === 'CameraTab') {
                        iconName = focused ? 'camera' : 'camera-outline';
                    } else if (route.name === 'CollageTab') {
                        iconName = focused ? 'images' : 'images-outline';
                    } else if (route.name === 'PrintTab') {
                        iconName = focused ? 'print' : 'print-outline';
                    } else {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#007AFF',
                tabBarInactiveTintColor: '#8E8E93',
                headerShown: false,
            })}
        >
            <Tab.Screen
                name="CameraTab"
                component={CameraStack}
                options={{ tabBarLabel: 'Camera' }}
            />
            <Tab.Screen
                name="CollageTab"
                component={CollageStack}
                options={{ tabBarLabel: 'Templates' }}
            />
            <Tab.Screen
                name="PrintTab"
                component={PrintStack}
                options={{ tabBarLabel: 'Print' }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileStack}
                options={{ tabBarLabel: 'Profile' }}
            />
        </Tab.Navigator>
    );
};

export default OperatorNavigator;
