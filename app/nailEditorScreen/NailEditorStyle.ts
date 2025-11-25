import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
  headerContainer: {
    height: 50,
    backgroundColor: "black",
  },
  headerInnerContainer: {
    flex: 1,
    backgroundColor: "white",
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 6,
  },
  imageContainer: {
    width: "100%",
    backgroundColor: "#000",
  },
  handImage: {
    width: "100%",
    height: "100%",
    alignSelf: "flex-start",
  },
  nailContainer: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  previewMarker: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    width: 20,
    height: 20,
  },
  previewDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderWidth: 1,
    borderColor: "#000",
  },
  controls: {
    height: 160,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 16,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  controlLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  slider: {
    width: "100%",
    height: 40,
  },
  infoContainer: {
    alignItems: "center",
    marginTop: 12,
  },
  infoText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 4,
    textAlign: "center",
  },
  tipText: {
    color: "#666",
    fontSize: 12,
    textAlign: "center",
  },
});
