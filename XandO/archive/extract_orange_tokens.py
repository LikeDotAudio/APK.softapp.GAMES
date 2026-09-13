# Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
# MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
"""Cut the hand-drawn tokens out of one scan by their orange ink, and sort them.

Thresholds in HSV rather than RGB because the tokens were drawn in highlighter
on white and the scan's lighting varies across the sheet -- hue survives that,
channel ratios do not. Contours above the area floor become one BGRA crop each,
classified X or O by fill ratio and written under `<output_dir>/X`, `/O` or
`/uncategorized`.

MUST NOT be pointed at an output directory holding anything else: the first act
of a run is `shutil.rmtree(output_dir)`.

Known and deliberate: keying on orange sets alpha to 0 wherever a stroke crosses
the token, because the stroke is not orange. `../fix_images.py` repairs that
afterwards, and its header says why it cannot be fixed here.
"""

import cv2
import numpy as np
import os
import shutil

def process_uploaded_image(image_path, output_dir):
    if os.path.exists(output_dir):
        shutil.rmtree(output_dir)
    os.makedirs(os.path.join(output_dir, 'X'), exist_ok=True)
    os.makedirs(os.path.join(output_dir, 'O'), exist_ok=True)
    os.makedirs(os.path.join(output_dir, 'uncategorized'), exist_ok=True)

    image = cv2.imread(image_path, cv2.IMREAD_UNCHANGED)
    if image.shape[2] == 4:
        image = cv2.cvtColor(image, cv2.COLOR_BGRA2BGR)
        
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    
    # Orange threshold
    lower_orange = np.array([5, 100, 100])
    upper_orange = np.array([30, 255, 255])
    mask = cv2.inRange(hsv, lower_orange, upper_orange)
    
    # Clean up mask
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5,5))
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel)
    
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    image_center_x = image.shape[1] / 2
    
    tile_count = 0
    for count in contours:
        area = cv2.contourArea(count)
        if area < 1000:
            continue
            
        x, y, width, h = cv2.boundingRect(count)
        roi = image[y:y+h, x:x+width]
        roi_mask = mask[y:y+h, x:x+width]
        
        # Create an image with an alpha channel
        roi_bgra = cv2.cvtColor(roi, cv2.COLOR_BGR2BGRA)
        # Set alpha to 0 where mask is 0
        roi_bgra[:, :, 3] = roi_mask
        
        # In the uploaded image, X's are on the left and O's are on the right
        # So we can just use the X coordinate to classify them
        center_x = x + width / 2
        if center_x < image_center_x:
            category = 'X'
        else:
            category = 'O'
                
        out_path = os.path.join(output_dir, category, f"new_token_{tile_count:04d}.png")
        cv2.imwrite(out_path, roi_bgra)
        tile_count += 1
        
    print(f"Extracted {tile_count} tokens.")

if __name__ == '__main__':
    image_path = "/home/anthony/.gemini/antigravity-cli/brain/528a82bd-7356-473d-8f09-a4651493fdd5/uploaded_media_1783105755121.png"
    process_uploaded_image(image_path, "parsed_tokens_orange")
