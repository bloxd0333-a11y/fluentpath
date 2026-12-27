"""Reads the texts listed by collect.ts aloud and saves one mp3 each, skipping files that exist.

Usage: python synth.py <jobs.json> <audio folder> <kokoro model folder> [workers]
"""
import json
import multiprocessing as mp
import os
import subprocess
import sys

import numpy as np

VOICES = {"f": 1, "m": 6}  # Kokoro v0.19 speakers: af_bella, am_michael


def work(args):
    jobs, out, model, n, workers = args
    import sherpa_onnx as so

    kokoro = so.OfflineTtsKokoroModelConfig(
        model=f"{model}/model.onnx", voices=f"{model}/voices.bin", tokens=f"{model}/tokens.txt", data_dir=f"{model}/espeak-ng-data"
    )
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=kokoro, num_threads=1)))
    failed = []
    for i, job in enumerate(jobs[n::workers]):
        path = os.path.join(out, job["path"])
        parts = [np.zeros(1900, np.float32)]  # a short lead-in: some headphones swallow the first moment
        rate = 24000
        for line in job["say"]:
            audio = tts.generate(line["text"], sid=VOICES[line["voice"]], speed=0.93)
            rate = audio.sample_rate
            parts += [np.asarray(audio.samples, np.float32), np.zeros(rate // 5, np.float32)]
        pcm = np.concatenate(parts)
        peak = float(np.abs(pcm).max())
        if len(pcm) < rate * 0.4 or peak < 0.02:
            failed.append(job["text"])
            continue
        pcm = pcm * min(0.89 / peak, 4)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        tmp = path + ".part"
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", "-b:a", "32k", "-f", "mp3", tmp],
            input=pcm.astype(np.float32).tobytes(), check=True,
        )
        os.replace(tmp, path)
        if n == 0 and i % 50 == 0:
            print(f"{i * workers}/{len(jobs)}", flush=True)
    return failed


if __name__ == "__main__":
    jobs, out, model = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]
    workers = int(sys.argv[4]) if len(sys.argv) > 4 else os.cpu_count()
    todo = [j for j in jobs if not os.path.exists(os.path.join(out, j["path"]))]
    print(f"{len(jobs)} texts, {len(todo)} without audio", flush=True)
    workers = max(1, min(workers, len(todo)))
    with mp.Pool(workers) as pool:
        failed = sum(pool.map(work, [(todo, out, model, n, workers) for n in range(workers)]), [])
    if failed:
        print("No usable audio for:", *failed, sep="\n  ")
        sys.exit(1)
