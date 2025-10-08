import React from 'react';

import { ScreenWithLinks } from './ScreenWithLinks';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const { Screen, Navigator } = createNativeStackNavigator();

export const NestedNavigator = () => {
    return (
        <Navigator>
            <Screen
                name="Screen1"
                component={() => (
                    <ScreenWithLinks links={[{ routeName: 'Screen2' }]} />
                )}
            />
            <Screen
                name="Screen2"
                component={() => (
                    <ScreenWithLinks
                        links={[
                            { routeName: 'Screen1' },
                            { routeName: 'About' }
                        ]}
                    />
                )}
            />
        </Navigator>
    );
};
