import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuthStore } from '../store/authStore';
import AuthNavigator from './AuthNavigator';
import AdminNavigator from './AdminNavigator';
import OperatorNavigator from './OperatorNavigator';

export type RootStackParamList = {
    Auth: undefined;
    Admin: undefined;
    Operator: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const RootNavigator = () => {
    const { isAuthenticated, user } = useAuthStore();

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <NavigationContainer>
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    {!isAuthenticated ? (
                        <Stack.Screen name="Auth" component={AuthNavigator} />
                    ) : user?.role === 'admin' ? (
                        <Stack.Screen name="Admin" component={AdminNavigator} />
                    ) : (
                        <Stack.Screen name="Operator" component={OperatorNavigator} />
                    )}
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaView>
    );
};

export default RootNavigator;
