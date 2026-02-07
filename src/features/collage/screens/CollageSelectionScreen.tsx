import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CollageSelectionScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Collage Selection Screen - To Be Implemented</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: '#000000',
        fontSize: 18,
    },
});

export default CollageSelectionScreen;
