"""
HandSpeak AI — ISL Sign Language Model Training Script
=====================================================
This script demonstrates how to train a sign language recognition model
using MediaPipe hand landmarks + LSTM/CNN classification.

Requirements:
  pip install mediapipe opencv-python tensorflow numpy scikit-learn

Dataset: Collect your own ISL videos or use INCLUDE dataset
"""

import os
import cv2
import numpy as np
import mediapipe as mp
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import json

# ─── Configuration ──────────────────────────────
DATA_DIR = 'isl_data'         # Directory with sign videos/images
SIGNS = ['hello', 'help', 'doctor', 'thank_you', 'yes', 'no', 'water',
         'food', 'medicine', 'pain', 'good', 'bad', 'family', 'home']
SEQUENCE_LENGTH = 30          # Frames per sign video
LANDMARK_COUNT = 21           # MediaPipe hand landmarks
FEATURES = LANDMARK_COUNT * 3 # x, y, z per landmark

# ─── MediaPipe Setup ─────────────────────────────
mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils

def extract_landmarks(frame):
    """Extract 21 hand landmarks from a video frame."""
    with mp_hands.Hands(
        static_image_mode=True,
        max_num_hands=2,
        min_detection_confidence=0.5
    ) as hands:
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        results = hands.process(rgb)
        if results.multi_hand_landmarks:
            # Use dominant hand (first detected)
            landmarks = results.multi_hand_landmarks[0]
            return np.array([[lm.x, lm.y, lm.z] for lm in landmarks.landmark]).flatten()
    return np.zeros(FEATURES)

def collect_data_from_camera(sign_name, num_samples=50):
    """
    Collect training data from camera.
    Usage: Run this function for each sign.
    """
    os.makedirs(f'{DATA_DIR}/{sign_name}', exist_ok=True)
    cap = cv2.VideoCapture(0)
    samples = []
    print(f"\n📸 Collecting data for: {sign_name}")
    print("Press SPACE to capture, Q to quit\n")
    
    while len(samples) < num_samples:
        ret, frame = cap.read()
        if not ret:
            break
        cv2.putText(frame, f'{sign_name} ({len(samples)}/{num_samples})', 
                    (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
        cv2.imshow('Collect Data', frame)
        
        key = cv2.waitKey(1)
        if key == ord(' '):
            landmarks = extract_landmarks(frame)
            samples.append(landmarks)
            np.save(f'{DATA_DIR}/{sign_name}/sample_{len(samples)}.npy', landmarks)
            print(f"  Captured sample {len(samples)}")
        elif key == ord('q'):
            break
    
    cap.release()
    cv2.destroyAllWindows()
    return np.array(samples)

def load_dataset():
    """Load all collected sign data."""
    X, y = [], []
    for sign in SIGNS:
        sign_dir = f'{DATA_DIR}/{sign}'
        if not os.path.exists(sign_dir):
            print(f"Warning: No data for {sign}")
            continue
        for fname in os.listdir(sign_dir):
            if fname.endswith('.npy'):
                landmarks = np.load(f'{sign_dir}/{fname}')
                X.append(landmarks)
                y.append(sign)
    return np.array(X), np.array(y)

def create_synthetic_data():
    """
    Generate synthetic training data for demonstration.
    In real use, replace with actual video data.
    """
    print("⚠️  Generating SYNTHETIC data for demo. Use real ISL videos for production!")
    X, y = [], []
    np.random.seed(42)
    
    # Each sign gets unique "landmark signature" with some variation
    sign_patterns = {}
    for i, sign in enumerate(SIGNS):
        # Base pattern for each sign (unique per sign)
        base = np.random.rand(FEATURES) * 0.3 + (i * 0.02)
        sign_patterns[sign] = base
        
        # Generate 100 samples per sign with noise
        for _ in range(100):
            noise = np.random.normal(0, 0.02, FEATURES)
            sample = np.clip(base + noise, 0, 1)
            X.append(sample)
            y.append(sign)
    
    return np.array(X), np.array(y), sign_patterns

def train_model(X, y):
    """Train a simple neural network for sign classification."""
    try:
        import tensorflow as tf
        from tensorflow import keras
        
        # Encode labels
        le = LabelEncoder()
        y_encoded = le.fit_transform(y)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y_encoded, test_size=0.2, random_state=42, stratify=y_encoded
        )
        
        num_classes = len(le.classes_)
        
        # Model architecture
        model = keras.Sequential([
            keras.layers.Dense(256, activation='relu', input_shape=(FEATURES,)),
            keras.layers.Dropout(0.3),
            keras.layers.Dense(128, activation='relu'),
            keras.layers.Dropout(0.3),
            keras.layers.Dense(64, activation='relu'),
            keras.layers.Dense(num_classes, activation='softmax')
        ])
        
        model.compile(
            optimizer='adam',
            loss='sparse_categorical_crossentropy',
            metrics=['accuracy']
        )
        
        print("\n🧠 Training model...")
        history = model.fit(
            X_train, y_train,
            epochs=50,
            batch_size=32,
            validation_data=(X_test, y_test),
            verbose=1
        )
        
        # Evaluate
        loss, acc = model.evaluate(X_test, y_test)
        print(f"\n✅ Model Accuracy: {acc*100:.2f}%")
        
        # Save model
        model.save('handspeak_model.h5')
        print("💾 Model saved as handspeak_model.h5")
        
        # Save label mapping
        labels = {int(i): str(cls) for i, cls in enumerate(le.classes_)}
        with open('label_map.json', 'w') as f:
            json.dump(labels, f, indent=2)
        print("💾 Label map saved as label_map.json")
        
        # Convert to TensorFlow.js (for browser use)
        try:
            import tensorflowjs as tfjs
            tfjs.converters.save_keras_model(model, 'tfjs_model')
            print("💾 TF.js model saved in tfjs_model/")
            print("\n📋 To use in browser:")
            print("   1. Copy tfjs_model/ to frontend/assets/")
            print("   2. Load with: tf.loadLayersModel('/assets/tfjs_model/model.json')")
        except ImportError:
            print("\n💡 To convert to TF.js: pip install tensorflowjs")
            print("   Then run: tensorflowjs_converter --input_format=keras handspeak_model.h5 tfjs_model/")
        
        return model, le
    
    except ImportError:
        print("❌ TensorFlow not installed. Run: pip install tensorflow")
        return None, None

def predict_realtime(model, le):
    """Real-time sign prediction using trained model."""
    if model is None:
        print("No model available for prediction")
        return
    
    cap = cv2.VideoCapture(0)
    print("\n🎥 Real-time sign detection. Press Q to quit.")
    
    with mp_hands.Hands(
        min_detection_confidence=0.7,
        min_tracking_confidence=0.5
    ) as hands:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
            
            landmarks = extract_landmarks(frame)
            if landmarks.sum() > 0:
                pred = model.predict(landmarks.reshape(1, -1), verbose=0)
                class_idx = np.argmax(pred[0])
                confidence = pred[0][class_idx]
                sign = le.classes_[class_idx]
                
                if confidence > 0.7:
                    cv2.putText(frame, f'{sign} ({confidence:.0%})',
                                (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 1.5, (0, 255, 0), 3)
            
            cv2.imshow('HandSpeak AI — Sign Detection', frame)
            if cv2.waitKey(1) == ord('q'):
                break
    
    cap.release()
    cv2.destroyAllWindows()

if __name__ == '__main__':
    print("🤟 HandSpeak AI — Model Training")
    print("==================================\n")
    print("Options:")
    print("  1. Generate synthetic data + train (demo)")
    print("  2. Collect real data from camera")
    print("  3. Train from existing data")
    print("  4. Real-time prediction demo")
    
    choice = input("\nEnter choice (1-4): ").strip()
    
    if choice == '1':
        X, y, _ = create_synthetic_data()
        print(f"\n📊 Dataset: {len(X)} samples, {len(SIGNS)} signs")
        model, le = train_model(X, y)
    
    elif choice == '2':
        for sign in SIGNS:
            print(f"\nReady to collect '{sign}'. Press Enter to start...")
            input()
            collect_data_from_camera(sign, 50)
        X, y = load_dataset()
        model, le = train_model(X, y)
    
    elif choice == '3':
        X, y = load_dataset()
        if len(X) == 0:
            print("No data found. Run option 2 first.")
        else:
            print(f"Loaded {len(X)} samples")
            model, le = train_model(X, y)
    
    elif choice == '4':
        # Load existing model
        try:
            import tensorflow as tf
            from sklearn.preprocessing import LabelEncoder
            model = tf.keras.models.load_model('handspeak_model.h5')
            with open('label_map.json') as f:
                labels = json.load(f)
            le = LabelEncoder()
            le.classes_ = np.array([labels[str(i)] for i in range(len(labels))])
            predict_realtime(model, le)
        except Exception as e:
            print(f"Error loading model: {e}")
            print("Train a model first (option 1, 2, or 3)")
