#!/bin/sh
# sh tools/historias3d/hacer.sh posts/<fecha> [segundo de la portada]
# Une video.mp4 (render3d.mjs ya terminado) con el sonido -> reel.mp4 + cover.jpg
set -e
H="$(cd "$(dirname "$0")" && pwd)"; D="$(cd "$1" && pwd)"
[ -f "$D/video.mp4" ] || { echo "Falta video.mp4: correr antes render3d.mjs hasta que diga VIDEO LISTO"; exit 1; }
python3 "$H/../historias/sonido.py" "$D"
ffmpeg -y -v error -i "$D/video.mp4" -i "$D/mezcla.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 27 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=7 -ar 44100 -ac 2 -c:a aac -b:a 160k -shortest -movflags +faststart "$D/reel.mp4"
node "$H/render3d.mjs" "$D" --portada "${2:-2}"
ffprobe -v error -show_entries format=duration,size -of compact "$D/reel.mp4"
