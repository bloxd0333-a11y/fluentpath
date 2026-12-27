#!/usr/bin/env bash
# Makes the recorded audio that is still missing. Usage: scripts/audio/generate.sh <audio folder>
#   LESSONS="^s1-"     only the lessons whose id matches
#   REDO="exact text"  records that one text again
#   TTS_HOME           where the voice model and its Python packages are kept (default ~/.cache/fluentpath-tts)
# Needs node, python3 and ffmpeg. The first run downloads the voice (about 300 MB).
set -euo pipefail
out=$(mkdir -p "$1" && cd "$1" && pwd)
cd "$(dirname "$0")/../.."
home=${TTS_HOME:-$HOME/.cache/fluentpath-tts}
model=kokoro-en-v0_19
mkdir -p "$home"
[ -d "$home/venv" ] || python3 -m venv "$home/venv"
# sherpa-onnx 2 needs a word list this voice doesn't come with.
"$home/venv/bin/pip" -q --disable-pip-version-check install "sherpa-onnx==1.13.8" "numpy"
[ -d "$home/$model" ] || curl -fL "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$model.tar.bz2" | tar -xj -C "$home"
jobs=$(mktemp)
trap 'rm -f "$jobs"' EXIT
npx tsx scripts/audio/collect.ts "$jobs"
if [ -n "${REDO:-}" ]; then
  rm -f "$out/$(npx tsx -e 'import { audioPath } from "./src/lib/audio-key"; console.log(audioPath(process.env.REDO!))')"
fi
"$home/venv/bin/python" scripts/audio/synth.py "$jobs" "$out" "$home/$model"
