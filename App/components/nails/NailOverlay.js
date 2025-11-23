import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { DESIGN_WIDTH, DESIGN_HEIGHT } from '../../constant/enum';

export default function NailOverlay({
  shared,
  nailDesign,
  selectedNail,
  scaleFactor = 1,
}) {
  const { translateX, translateY, scale, rotation, opacity } = shared;

  const animatedStyle = useAnimatedStyle(() => ({
    position: 'absolute',
    left: translateX.value,
    top: translateY.value,
    width: DESIGN_WIDTH * scaleFactor,
    height: DESIGN_HEIGHT * scaleFactor,
    transform: [{ scale: scale.value }, { rotateZ: `${rotation.value}rad` }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[animatedStyle, styles.glowContainer]}>
      <Animated.Image
        source={nailDesign}
        resizeMode="contain"
        style={styles.nailImage}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  glowContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  nailImage: {
    width: '90%',
    height: '90%',
  },
});
