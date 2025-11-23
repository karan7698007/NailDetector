import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';

export default function CustomSlider({ sliderRef, opacityShared }) {
  return (
    <View style={styles.sliderBox} pointerEvents="box-none">
      <Text style={styles.sliderLabel}>Opacity</Text>
      <Slider
        ref={sliderRef}
        minimumValue={0.15}
        maximumValue={1}
        value={opacityShared.value}
        onValueChange={v => {
          'worklet';
          opacityShared.value = v;
        }}
        minimumTrackTintColor="#FF4FA7"
        thumbTintColor="#FF69B4"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sliderBox: {
    position: 'absolute',
    bottom: 45,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.92)',
    padding: 12,
    borderRadius: 15,
    elevation: 10,
  },
  sliderLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FF2F92',
    textAlign: 'center',
    marginBottom: 4,
  },
});
