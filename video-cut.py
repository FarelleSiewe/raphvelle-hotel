import os
import math
import cv2

VIDEO_PATH = r"C:\00_Test\raphvelle-hotel\videos\video-hero.mp4"
OUT_DIR    = r"C:\00_Test\raphvelle-hotel\videos\frames_jpg"
EVERY_SEC  = 1  # une image toutes les 10 secondes

os.makedirs(OUT_DIR, exist_ok=True)

cap = cv2.VideoCapture(VIDEO_PATH)
if not cap.isOpened():
    raise RuntimeError(f"Impossible d'ouvrir la vidéo: {VIDEO_PATH}")

fps = cap.get(cv2.CAP_PROP_FPS)
if fps <= 0:
    raise RuntimeError("FPS invalide. Impossible de calculer les timestamps.")

frame_idx = 0
next_ts = EVERY_SEC  # on commence à 10s (donc frame_0010.jpg)
saved = 0

while True:
    ok, frame = cap.read()
    if not ok or frame is None:
        break

    frame_idx += 1
    t = frame_idx / fps  # temps actuel en secondes (approx)

    # Si on a atteint (ou dépassé) le prochain timestamp à capturer
    if t + (0.5 / fps) >= next_ts:  # petite marge pour arrondis
        sec = int(round(next_ts))
        out_path = os.path.join(OUT_DIR, f"frame_{sec:04d}.jpg")
        cv2.imwrite(out_path, frame, [int(cv2.IMWRITE_JPEG_QUALITY), 95])
        saved += 1

        next_ts += EVERY_SEC

cap.release()
print(f"Terminé: {saved} images .jpg enregistrées dans: {OUT_DIR}")
