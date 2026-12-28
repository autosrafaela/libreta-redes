#!/bin/sh
# sh tools/historias/hacer.sh posts/<fecha> [segundo de la portada]  -> reel.mp4 + cover.jpg
set -e
H="$(cd "$(dirname "$0")" && pwd)"; D="$(cd "$1" && pwd)"
[ -f "$D/tiempos.json" ] && [ -f "$D/voz.wav" ] && [ "$D/voz.wav" -nt "$D/guion.json" ] || python3 "$H/voz.py" "$D"
python3 "$H/sonido.py" "$D"
node "$H/render.mjs" "$D"
ffmpeg -y -v error -i "$D/video.mp4" -i "$D/mezcla.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=7 -ar 44100 -ac 2 -c:a aac -b:a 160k -shortest -movflags +faststart "$D/reel.mp4"
node "$H/render.mjs" "$D" --portada "${2:-3}"
ffprobe -v error -show_entries format=duration,size -of compact "$D/reel.mp4"
