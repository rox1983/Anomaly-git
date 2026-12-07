# Hasta Samudrika Reader

A palm-reading page that runs entirely in the browser. You give it a palm photo. MediaPipe finds the hand, the palm-line-reader model traces the heart, head and life lines, and the page reads them using Hasta Sāmudrika conventions: Āyu, Mātṛ and Pitṛ rekhās, the nine parvatas and the śubha lakṣaṇas.

## Run it

The page loads its model files with `fetch`, so it needs to be served over http. Opening the file directly won't work.

- **Laptop:** in this folder, run `python3 -m http.server 8000`, then open http://localhost:8000
- **iPad / anywhere:** put the folder in a GitHub repo and turn on GitHub Pages (Settings → Pages → deploy from the main branch). Any static host works.

## Contents

- `index.html`: the page (UI, line measurement, Samudrika interpretation)
- `models/palm_lines_fp16.onnx`: line segmentation model from https://github.com/samuelwbarber/palm-line-reader (MIT, Sam Barber)
- `models/hand_landmarker.task`: MediaPipe hand landmarker (Apache 2.0, Google), from the same repo
- `lib/`: onnxruntime-web 1.20.1 (MIT, Microsoft) and @mediapipe/tasks-vision 0.10.14 (Apache 2.0), copied from npm
- `sample.jpg`: sample palm from the palm-line-reader repo

The readings are in the `readAyu`, `readMatru`, `readPitru`, `readFingers`, `MOUNTS` and `SIGNS` sections of `index.html`. Edit them to match your own lineage of interpretation.
