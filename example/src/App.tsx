import {DatadogProvider, TrackingConsent } from '@datadog/mobile-react-native'
import { DdRumReactNavigationTracking, type ViewNamePredicate } from '@datadog/mobile-react-navigation';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import type {Route} from '@react-navigation/native';
import * as React from 'react';

import { navigationRef } from './NavigationRoot';
import { getDatadogConfig, onDatadogInitialization } from './ddUtils';
import AboutScreen from './screens/AboutScreen';
import ErrorScreen from './screens/ErrorScreen';
import MainScreen from './screens/MainScreen';
import { NestedNavigator } from './screens/NestedNavigator/NestedNavigator';
import style from './screens/styles';

const Tab = createBottomTabNavigator();

const viewPredicate: ViewNamePredicate = function customViewNamePredicate(_route: Route<string, any | undefined>, trackedName: string) {
  return `Custom RN ${  trackedName}`;
}

export default function App() {
  return (
    <DatadogProvider configuration={getDatadogConfig(TrackingConsent.GRANTED)} onInitialization={onDatadogInitialization}>
      <NavigationContainer ref={navigationRef} onReady={() => {
        DdRumReactNavigationTracking.startTrackingViews(navigationRef.current, viewPredicate)
      }}
     linking={{config: {
        screens: {
            Home: 'home',
            About: 'about',
            Error: 'error',
            Nested: {
              screens: {
                Screen1: 'screen1',
                Screen2: 'screen2',
              }
            }
        }},
         prefixes: ['ddexample://']
      }
      }
      >
        <Tab.Navigator screenOptions={{
          tabBarLabelStyle: style.tabLabelStyle,
          tabBarStyle: style.tabItemStyle,
          tabBarIcon: () => null
        }}>
          <Tab.Screen name="Home" component={MainScreen} />
          <Tab.Screen name="Error" component={ErrorScreen} />
          <Tab.Screen name="About" component={AboutScreen} />
          <Tab.Screen name="Nested" component={NestedNavigator} />
        </Tab.Navigator>
      </NavigationContainer>
    </DatadogProvider>
  )
}
