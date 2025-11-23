import { useRef } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';

export default function useNailGestures() {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const baseScale = useSharedValue(1);
  const baseRotation = useSharedValue(0);
  const panStartX = useSharedValue(0);
  const panStartY = useSharedValue(0);
  const opacity = useSharedValue(1);
  // PINCH
  const pinch = Gesture.Pinch()
    .onBegin(() => {
      baseScale.value = scale.value;
    })
    .onUpdate(e => {
      scale.value = baseScale.value * e.scale;
    })
    .onEnd(() => {
      baseScale.value = scale.value;
    });
  // ROTATE
  const rotateGesture = Gesture.Rotation()
    .onBegin(() => {
      baseRotation.value = rotation.value;
    })
    .onUpdate(e => {
      rotation.value = baseRotation.value + e.rotation;
    })
    .onEnd(() => {
      baseRotation.value = rotation.value;
    });
  // PAN
  const pan = Gesture.Pan()
    .onBegin(() => {
      panStartX.value = translateX.value;
      panStartY.value = translateY.value;
    })
    .onUpdate(e => {
      translateX.value = panStartX.value + e.translationX;
      translateY.value = panStartY.value + e.translationY;
    })
    .onEnd(() => {
      panStartX.value = translateX.value;
      panStartY.value = translateY.value;
    });
  const composed = Gesture.Simultaneous(pinch, rotateGesture, pan);
  const shared = {
    translateX,
    translateY,
    scale,
    rotation,
    opacity,
  };
  return { gesture: composed, shared };
}
