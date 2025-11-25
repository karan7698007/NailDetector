import { GestureHandlerRootView } from "react-native-gesture-handler";
import NailEditorScreen from "./nailEditorScreen/NailEditorScreen";

export default function Index() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NailEditorScreen />
    </GestureHandlerRootView>
  );
}
