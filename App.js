import React from 'react';
import { StatusBar } from 'react-native';
import NailDesignerScreen from './App/screens/NailDesignerScreen';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <NailDesignerScreen />
    </SafeAreaView>
  );
}
