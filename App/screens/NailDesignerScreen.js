import React, { useState, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import {
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import useNailGestures from '../hooks/useNailGestures';
import pointInPolygon from '../utils/geometry/pointInPolygon';
import { ORIG_W, ORIG_H } from '../constant/enum';
import NailOverlay from '../components/nails/NailOverlay';
import CustomSlider from '../components/CustomSlider';
import nailData from '../assets/data/test_image_points.json';
import { Images } from '../assets';
export default function NailDesignerScreen() {
  const [selectedNail, setSelectedNail] = useState(null);
  const [imgLayout, setImgLayout] = useState(null);
  const sliderRef = useRef();
  
  const { gesture, shared } = useNailGestures();
  const handleTap = e => {
    if (!imgLayout) return;
    const { locationX: x, locationY: y } = e.nativeEvent;
    const scaleX = imgLayout.width / ORIG_W;
    const scaleY = imgLayout.height / ORIG_H;
    for (let nail of nailData.predictions) {
      const scaledPoints = nail.points.map(p => ({
        x: p.x * scaleX,
        y: p.y * scaleY,
      }));
      if (pointInPolygon({ x, y }, scaledPoints)) {
        setSelectedNail(nail);
        shared.translateX.value = nail.x * scaleX - 130 / 2;
        shared.translateY.value = nail.y * scaleY - 200 / 2;
        shared.scale.value = 0.35;
        shared.opacity.value = 1;
        break;
      }
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <GestureDetector gesture={gesture} simultaneousHandlers={[sliderRef]}>
          <View style={styles.container}>
            <TouchableWithoutFeedback onPress={handleTap}>
              <Image
                source={Images.hand}
                style={styles.image}
                resizeMode="cover"
                onLayout={e => setImgLayout(e.nativeEvent.layout)}
              />
            </TouchableWithoutFeedback>
            {selectedNail && (
              <NailOverlay
                shared={shared}
                nailDesign={Images.nail}
                selectedNail={selectedNail}
              />
            )}
          </View>
        </GestureDetector>
      </GestureHandlerRootView>
      {selectedNail && (
        <CustomSlider sliderRef={sliderRef} opacityShared={shared.opacity} />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: '100%' },
});
