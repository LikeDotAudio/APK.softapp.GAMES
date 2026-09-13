# Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
# MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
"""Repair the alpha channel of the extracted tic-tac-toe tokens, in place.

Reads every `new_token_*.png` in the CURRENT DIRECTORY and rewrites it. There is
no input path and no output path: run it from the folder holding the tokens.

THE CONSTRAINT THAT SHAPED THIS: the ink cannot be recovered by re-thresholding
the original scan, because these PNGs are already the output of
`archive/extract_orange_tokens.py` -- which keyed on orange and so punched alpha
to 0 wherever a stroke was drawn, the strokes not being orange. The colour data
survived that pass; the alpha did not. So the alpha is REPAIRED from what is
left: dark pixels are re-opaqued, and the result is closed morphologically to
seal the token body rather than re-cut from a source this script does not have.

MUST NOT be run twice expecting a second improvement, and must not be pointed at
raw scans -- it assumes a BGRA image whose alpha already carries the token
outline.
"""

import cv2
import numpy as np
import glob
import os

files = glob.glob('new_token_*.png')
for file in files:
    image = cv2.imread(file, cv2.IMREAD_UNCHANGED)
    if image is not None:
        b, g, r, a = cv2.split(image)

        # Darkness cannot separate ink from ground here -- both are dark -- so the
        # holes the ink punched in alpha are sealed geometrically instead. The
        # ellipse must stay larger than the widest stroke and smaller than the gap
        # between two tokens, or closing either misses ink or welds neighbours.
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))
        new_alpha = cv2.morphologyEx(a, cv2.MORPH_CLOSE, kernel)

        cv2.imwrite(file, cv2.merge([b, g, r, new_alpha]))

from PIL import Image
for file in files:
    # Just open and save with PIL to guarantee standard PNG encoding
    with Image.open(file) as im:
        im.save(file, "PNG")

print("Fixed images!")
