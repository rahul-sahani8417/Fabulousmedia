import os
import glob
from PIL import Image

brain_dir = r"C:\Users\rksah\.gemini\antigravity-ide\brain\fa53eb2b-fa3a-430c-91f6-ffcccf453eda"
images = glob.glob(os.path.join(brain_dir, "*.png"))

print(f"Found {len(images)} images:")
for img_path in images:
    try:
        with Image.open(img_path) as img:
            print(f"File: {os.path.basename(img_path)} | Size: {img.size} | Mode: {img.mode}")
    except Exception as e:
        print(f"Error reading {img_path}: {e}")
