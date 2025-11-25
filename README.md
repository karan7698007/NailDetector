# Welcome to this developer test project! 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   # or
   npm run android
   # or
   npm run ios
   ```

# The task

### **Objective**

This task is designed to evaluate your ability to work with **images, gestures, transformations, and rendering performance** in React Native.
It simulates a simplified version of the functionality you would implement in the role.

---

# 📌 **Task Description**

You are given 2 images and a json file located in the `task_images` folder in the repository:

* **One photo of a hand** with visible fingernails
* **Detected nail locations** json file with coordinates
* **One transparent PNG nail design**


Your task is to create a small React Native screen with the following functionality:

### ✅ **Requirements**

1. **Display the hand image** (we will provide the file).
2. Allow the user to **tap on a specific nail** (we will provide json file with approximate coordinates).
3. After tapping the nail, **place the nail design PNG** on top of that nail.
4. Allow the user to interactively adjust the overlay using gestures:

   * **Scale** (pinch)
   * **Rotate** (two-finger rotation)
   * **Opacity** (slider UI element)
5. The design should remain **positioned correctly** on top of the nail as the user manipulates it.
6. **The interaction must be smooth and responsive** (≥ 30 FPS feel).
7. You may use **any libraries** you prefer (or even custom modules).
   Pure JS solutions are acceptable as long as performance remains good.

---

# ✅ **Technical Expectations**

* The overlay should visually align with the nail in a way that makes sense (doesn’t need to be pixel-perfect).
* The design should blend naturally with the hand image (opacity control is the minimum requirement).
* The UI must not freeze or lag during interactions.
* Code should be clean, readable, and organized.

---

# ✅ **Deliverables**

Please submit:

1. A **GitHub repository** (fork this repository and submit the link) containing the project.
2. A short **README** that includes:

   * Libraries used
   * Your reasoning for important decisions
   * Any limitations or things you would improve with more time

Optional but appreciated: screenshots or a short screen recording of the result.

---

# ✅ **Evaluation Criteria**

You will be evaluated on:

* Code quality and structure
* Correctness of the functionality
* Smoothness and performance
* Understanding of gestures and transformations
* Ability to work with layered images
* Professionalism of the overall delivery

---

# ✅ **Time Expectation & Compensation**

This task is designed to take **1.5–3 hours** for skilled developers.



