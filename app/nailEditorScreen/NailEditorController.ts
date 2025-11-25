import { useEffect, useState } from "react";
import { Image } from "react-native";
import { Gesture } from "react-native-gesture-handler";
import { useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import predictionsData from "../../task_images/test_image_points.json";

// Import your assets
const HAND_IMAGE_URI = require("../../task_images/hand.jpeg");
const NAIL_PNG_URI = require("../../task_images/nail_cutout.png");

// Constants
const PREVIEW_SIZE = 60;

interface NailTransform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
  baseX: number;
  baseY: number;
  baseScale: number;
  baseRotation: number;
}
const NailEditorController = () => {
  // State
  const [predictions, setPredictions] = useState<any[]>([]);
  const insets = useSafeAreaInsets();
  const [handImageSize, setHandImageSize] = useState({ w: 1, h: 1 });
  const [handLayout, setHandLayout] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const [selectedPrediction, setSelectedPrediction] = useState<any>(null);
  const [initialPositions, setInitialPositions] = useState<{
    [key: string]: { x: number; y: number };
  }>({});
  const [nailTransforms, setNailTransforms] = useState<{
    [key: string]: NailTransform;
  }>({});

  // Shared values for CURRENTLY SELECTED nail
  const overlayCenterX = useSharedValue(0);
  const overlayCenterY = useSharedValue(0);
  const overlayScale = useSharedValue(1);
  const overlayRotation = useSharedValue(0);
  const overlayOpacity = useSharedValue(0.8);

  // Base values for gesture accumulation
  const baseX = useSharedValue(0);
  const baseY = useSharedValue(0);
  const baseScale = useSharedValue(1);
  const baseRotation = useSharedValue(0);

  // Load predictions and image size
  useEffect(() => {
    setPredictions(predictionsData?.predictions || []);

    try {
      const asset = Image.resolveAssetSource(HAND_IMAGE_URI);
      if (asset?.width && asset?.height) {
        setHandImageSize({ w: asset.width, h: asset.height });
      } else {
        setHandImageSize({ w: 1000, h: 1000 });
      }
    } catch (error) {
      setHandImageSize({ w: 1000, h: 1000 });
    }
  }, []);

  const handleHandLayout = (event: any) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    setHandLayout({ x, y, w: width, h: height });
  };

  const computeContainMetrics = () => {
    const { w: imgW, h: imgH } = handImageSize;
    const { w: layoutW, h: layoutH } = handLayout;

    const scale = Math.min(layoutW / imgW, layoutH / imgH);
    const displayW = imgW * scale;
    const displayH = imgH * scale;
    const offsetX = (layoutW - displayW) / 2;
    const offsetY = (layoutH - displayH) / 2;

    return { scale, displayW, displayH, offsetX, offsetY };
  };

  const mapImageToDisplay = (imgX: number, imgY: number) => {
    const { scale, offsetX, offsetY } = computeContainMetrics();
    return { x: imgX * scale + offsetX, y: imgY * scale + offsetY };
  };

  // Store initial positions
  useEffect(() => {
    if (handLayout.w > 0 && predictions.length > 0) {
      const positions: { [key: string]: { x: number; y: number } } = {};
      const transforms: { [key: string]: NailTransform } = {};

      predictions.forEach((prediction, index) => {
        const displayCenter = mapImageToDisplay(prediction.x, prediction.y);
        const initialX = displayCenter.x;
        const initialY = displayCenter.y;

        positions[`${index}`] = { x: initialX, y: initialY };

        transforms[`${index}`] = {
          x: initialX,
          y: initialY,
          scale: 1,
          rotation: 0,
          opacity: 0.8,
          baseX: initialX,
          baseY: initialY,
          baseScale: 1,
          baseRotation: 0,
        };
      });

      setInitialPositions(positions);
      setNailTransforms(transforms);
    }
  }, [handLayout, predictions]);

  const handlePreviewPress = (prediction: any, index: number) => {
    const nailKey = `${index}`;

    // Save current transformations before switching
    if (selectedPrediction) {
      const currentIndex = predictions.findIndex(
        (p) => p === selectedPrediction
      );
      if (currentIndex !== -1) {
        const currentKey = `${currentIndex}`;
        setNailTransforms((prev) => ({
          ...prev,
          [currentKey]: {
            x: overlayCenterX.value,
            y: overlayCenterY.value,
            scale: overlayScale.value,
            rotation: overlayRotation.value,
            opacity: overlayOpacity.value,
            baseX: baseX.value,
            baseY: baseY.value,
            baseScale: baseScale.value,
            baseRotation: baseRotation.value,
          },
        }));
      }
    }

    // Set new selection
    setSelectedPrediction(prediction);

    // Load transformations for the newly selected nail
    const nailTransform = nailTransforms[nailKey];
    if (nailTransform) {
      overlayCenterX.value = nailTransform.x;
      overlayCenterY.value = nailTransform.y;
      overlayScale.value = nailTransform.scale;
      overlayRotation.value = nailTransform.rotation;
      overlayOpacity.value = nailTransform.opacity;

      baseX.value = nailTransform.baseX;
      baseY.value = nailTransform.baseY;
      baseScale.value = nailTransform.baseScale;
      baseRotation.value = nailTransform.baseRotation;
    } else {
      // Initialize if not exists
      const initialPos = initialPositions[nailKey];
      if (initialPos) {
        overlayCenterX.value = initialPos.x;
        overlayCenterY.value = initialPos.y;
        overlayScale.value = 1;
        overlayRotation.value = 0;
        overlayOpacity.value = 0.8;

        baseX.value = initialPos.x;
        baseY.value = initialPos.y;
        baseScale.value = 1;
        baseRotation.value = 0;
      }
    }
  };
  const panGesture = Gesture.Pan()
    .maxPointers(1)
    .onBegin(() => {
      baseX.value = overlayCenterX.value;
      baseY.value = overlayCenterY.value;
    })
    .onUpdate((event) => {
      overlayCenterX.value = baseX.value + event.translationX;
      overlayCenterY.value = baseY.value + event.translationY;
    })
    .onEnd(() => {
      baseX.value = overlayCenterX.value;
      baseY.value = overlayCenterY.value;
    });

  const pinchGesture = Gesture.Pinch()
    .onBegin(() => {
      baseScale.value = overlayScale.value;
    })
    .onUpdate((event) => {
      const newScale = baseScale.value * event.scale;
      overlayScale.value = Math.max(0.1, Math.min(newScale, 5));
    })
    .onEnd(() => {
      baseScale.value = overlayScale.value;
    });

  const rotationGesture = Gesture.Rotation()
    .onBegin(() => {
      baseRotation.value = overlayRotation.value;
    })
    .onUpdate((event) => {
      overlayRotation.value = baseRotation.value + event.rotation;
    })
    .onEnd(() => {
      baseRotation.value = overlayRotation.value;
    });

  const composedGesture = Gesture.Simultaneous(
    panGesture,
    pinchGesture,
    rotationGesture
  );

  // Animated style for the selected overlay
  const overlayAnimatedStyle = useAnimatedStyle(() => {
    const width = PREVIEW_SIZE * overlayScale.value;
    const height = PREVIEW_SIZE * overlayScale.value;

    return {
      position: "absolute",
      left: overlayCenterX.value - width / 2,
      top: overlayCenterY.value - height / 2,
      width,
      height,
      opacity: overlayOpacity.value,
      transform: [{ rotate: `${overlayRotation.value}rad` }],
      borderWidth: 1,
      borderColor: "white",
      borderStyle: "dashed",
    };
  });

  const previewStyle = {
    width: PREVIEW_SIZE,
    height: PREVIEW_SIZE,
    opacity: 0.8,
  };

  return {
    handleHandLayout,
    HAND_IMAGE_URI,
    handLayout,
    predictions,
    selectedPrediction,
    nailTransforms,
    PREVIEW_SIZE,
    NAIL_PNG_URI,
    composedGesture,
    overlayAnimatedStyle,
    initialPositions,
    overlayOpacity,
    handlePreviewPress,
    insets,
    setSelectedPrediction,
  };
};

export default NailEditorController;
