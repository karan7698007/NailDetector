import Slider from "@react-native-community/slider";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import NailEditorController from "./NailEditorController";
import styles from "./NailEditorStyle";

export default function NailEditorScreen() {
  const {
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
  } = NailEditorController();
  return (
    <View
      style={[styles.container, { bottom: insets.bottom, top: insets.top }]}
    >
      <View style={styles.headerContainer}>
        <View style={styles.headerInnerContainer}>
          <Text style={styles.title}>Nail Editor</Text>
        </View>
      </View>
      <Pressable style={{ height: "65%", paddingVertical: 10 }}>
        <View style={styles.imageContainer} onLayout={handleHandLayout}>
          <Image
            source={HAND_IMAGE_URI}
            resizeMode="contain"
            style={styles.handImage}
          />

          {/* Unselected Nails with saved transformations */}
          {handLayout.w > 0 &&
            predictions.map((prediction, index) => {
              const isSelected = selectedPrediction === prediction;
              const nailKey = `${index}`;
              const nailTransform = nailTransforms[nailKey];

              if (!nailTransform || isSelected) return null;

              const width = PREVIEW_SIZE * nailTransform.scale;
              const height = PREVIEW_SIZE * nailTransform.scale;

              return (
                <View
                  key={`nail-${index}`}
                  style={[
                    styles.nailContainer,
                    {
                      left: nailTransform.x - width / 2,
                      top: nailTransform.y - height / 2,
                      width,
                      height,
                      opacity: nailTransform.opacity,
                    },
                    {
                      transform: [{ rotate: `${nailTransform.rotation}rad` }],
                    },
                  ]}
                >
                  <Image
                    source={NAIL_PNG_URI}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode="contain"
                  />
                </View>
              );
            })}

          {/* Selected Nail with Gestures */}
          {selectedPrediction && (
            <GestureDetector gesture={composedGesture}>
              <Animated.Image
                source={NAIL_PNG_URI}
                style={overlayAnimatedStyle}
                resizeMode="contain"
              />
            </GestureDetector>
          )}

          {/* Preview Markers for Selection */}
          {handLayout.w > 0 &&
            predictions.map((prediction, index) => {
              const isSelected = selectedPrediction === prediction;
              const initialPos = initialPositions[`${index}`];

              if (!initialPos || isSelected) return null;

              return (
                <Pressable
                  key={`preview-${index}`}
                  style={[
                    styles.previewMarker,
                    {
                      left: initialPos.x - 10,
                      top: initialPos.y - 10,
                    },
                  ]}
                  onPress={() => handlePreviewPress(prediction, index)}
                >
                  <View style={styles.previewDot} />
                </Pressable>
              );
            })}
        </View>
      </Pressable>

      {/* Controls */}
      {selectedPrediction && (
        <View style={styles.controls}>
          <Text style={styles.controlLabel}>Selected Nail Opacity</Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={1}
            value={0.8}
            onValueChange={(value) => {
              overlayOpacity.value = value;
            }}
            minimumTrackTintColor="#007AFF"
            maximumTrackTintColor="#CCCCCC"
            thumbTintColor="#007AFF"
          />

          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              {selectedPrediction
                ? `Selected: ${selectedPrediction.class} - Pinch with 2 fingers to scale`
                : "Tap on any white dot to select a nail"}
            </Text>
            <Text style={styles.tipText}>
              Drag to move • Pinch to scale • Two fingers to rotate
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
