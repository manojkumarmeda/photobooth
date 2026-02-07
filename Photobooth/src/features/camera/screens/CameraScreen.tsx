import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CameraScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Camera Screen - To Be Implemented</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: '#FFFFFF',
        fontSize: 18,
    },
});

export default CameraScreen;
