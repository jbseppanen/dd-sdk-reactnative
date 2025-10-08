import { View, Text, TouchableNativeFeedback, Button } from 'react-native';
import React from 'react';

import { about } from '../resources/strings.json';

import styles from './styles';
import {useNavigation, useRoute} from "@react-navigation/native";
import {DdRum, RumActionType} from "@datadog/mobile-react-native";

const AboutScreen = () => {
    const navigation = useNavigation();
    const {path} = useRoute();

    React.useEffect(() => {
        if (path) {
            DdRum.addAction(RumActionType.CUSTOM, 'DeepLinkComplete', {}, Date.now());
        } else {
            DdRum.addAction(RumActionType.CUSTOM, 'AboutScreenLoad', {}, Date.now());
        }
    })

    return (
        <View style={styles.defaultScreen}>
            <Text>Result: {about} </Text>
            <TouchableNativeFeedback
                accessibilityLabel="click_me_about"
                onPress={() => {
                    console.error('Not implemented', Error('Oups'));
                }}
            >
                <View style={styles.button}>
                    <Text>Click me</Text>
                </View>
            </TouchableNativeFeedback>
            <Button
                title="go to nested"
                onPress={() => navigation.navigate('Nested')}
            />
        </View>
    );
};

export default AboutScreen;
