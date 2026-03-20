# 🤟 Sign Language Data Resources for HandSpeak AI

## FREE ISL (Indian Sign Language) Datasets

### 1. INCLUDE Dataset (Best for ISL)
- **URL**: https://zenodo.org/record/4010759
- **Content**: 4,287 videos, 263 ISL words, 15 signers
- **License**: Creative Commons
- **Download**: ~2GB
- **Use**: Train word-level ISL classifier

### 2. ISLRTC Digital Dictionary
- **URL**: https://islrtc.nic.in/
- **Content**: Indian Sign Language Research & Training Centre
- **Official ISL standards by Indian govt**

### 3. IIT Bombay ISL Corpus
- **URL**: https://www.cse.iitb.ac.in/~pb/papers/2018-acl-isl.pdf
- **Content**: Research dataset with ISL sentences

---

## FREE General Sign Language Datasets

### 4. MS-ASL (American Sign Language)
- **URL**: https://www.microsoft.com/en-us/research/project/ms-asl/
- **Content**: 25,000 videos, 1000 ASL signs
- **License**: Research use

### 5. WLASL (Word-Level ASL)
- **URL**: https://dxli94.github.io/WLASL/
- **Content**: 21,083 videos, 2000 ASL words

### 6. LSA64 (Argentinian SL)
- **URL**: http://facundoq.github.io/datasets/lsa64/
- **Content**: 3200 videos, 64 signs

---

## Hand Landmark Tools

### MediaPipe Hands (Google)
```bash
pip install mediapipe
```
- 21 hand landmarks in real-time
- Works in browser via JS: https://cdn.jsdelivr.net/npm/@mediapipe/hands
- 95%+ detection accuracy

### OpenPose
- URL: https://github.com/CMU-Perceptual-Computing-Lab/openpose
- Full body + hand landmarks
- More accurate but heavier

---

## Synthetic Data Generation

For development/testing without real datasets:
```python
python train_model.py  # Option 1 generates synthetic data
```

---

## Recommended Training Pipeline

```
Step 1: Download INCLUDE dataset
Step 2: Extract MediaPipe landmarks from each video frame
Step 3: Build LSTM model (sequence of 30 frames × 63 features)
Step 4: Train for 100 epochs → ~90%+ accuracy
Step 5: Export as TF.js model
Step 6: Load in browser for real-time inference
```

---

## Browser-Ready Model Integration

```javascript
// In sign-detect.js, replace demo code with:
import * as tf from '@tensorflow/tfjs';
const model = await tf.loadLayersModel('/assets/tfjs_model/model.json');

// In hand results callback:
const landmarks = flattenLandmarks(results.multiHandLandmarks[0]);
const prediction = model.predict(tf.tensor2d([landmarks]));
const classIdx = prediction.argMax(1).dataSync()[0];
const sign = LABEL_MAP[classIdx];
```

---

## Multilingual Sign Language Standards

| Language | Organization | Notes |
|----------|-------------|-------|
| ISL | ISLRTC (Govt. of India) | Official Indian SL |
| BSL | British Deaf Assoc. | British Sign Language |
| ASL | NAD | American Sign Language |
| Auslan | Auslan Signbank | Australian SL |

> Note: ISL, BSL, and ASL are distinct languages with different grammar and vocabulary.
> This project focuses on ISL for Indian users.
