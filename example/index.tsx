/*
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache License Version 2.0.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2016-Present Datadog, Inc.
 */

// import { TrackingConsent } from '@datadog/mobile-react-native';
import { AppRegistry } from 'react-native';

import { name as appName, navigation as navigationLib } from './app.json';
import App from './src/App';

// import { initializeDatadog } from './src/ddUtils';

console.log(`Starting Application with navigation library: ${navigationLib}`);
AppRegistry.registerComponent(appName, () => App);
// initializeDatadog(TrackingConsent.GRANTED);
