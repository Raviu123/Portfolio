import asyncio
import json
import math
import os
import random
import struct
import wave

BASE_DIR = os.path.join(os.path.dirname(__file__), "..")
OUT_DIR = os.path.join(BASE_DIR, "public", "audio")
META_PATH = os.path.join(BASE_DIR, "src", "audioMeta.json")
os.makedirs(OUT_DIR, exist_ok=True)

SAMPLE_RATE = 44100
FPS = 30
TRANSITION_FRAMES = 15


def write_wav(filename: str, samples: list[float]):
    path = os.path.join(OUT_DIR, filename)
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        buf = bytearray()
        for s in samples:
            clamped = max(-1.0, min(1.0, s))
            buf.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(buf))
    print(f"Generated {path}")


def gen_sfx():
    # 1. Clean transition whoosh (0.42s)
    dur = 0.42
    n = int(SAMPLE_RATE * dur)
    whoosh = []
    prev = 0.0
    for i in range(n):
        t = i / n
        env = math.sin(math.pi * t) ** 1.7
        noise = random.uniform(-1.0, 1.0)
        alpha = 0.04 + 0.16 * math.sin(math.pi * t)
        prev = prev + alpha * (noise - prev)
        whoosh.append(prev * env * 0.38)
    write_wav("whoosh.wav", whoosh)

    # 2. Crisp UI pop (0.14s)
    dur = 0.14
    n = int(SAMPLE_RATE * dur)
    pop = []
    phase = 0.0
    for i in range(n):
        t = i / n
        freq = 560 * math.exp(-t * 5.2) + 190
        phase += 2 * math.pi * freq / SAMPLE_RATE
        env = math.exp(-t * 18.0) * min(1.0, t * 25)
        pop.append(math.sin(phase) * env * 0.28)
    write_wav("pop.wav", pop)

    # 3. Launch chime (0.95s)
    dur = 0.95
    n = int(SAMPLE_RATE * dur)
    chime = []
    freqs = [523.25, 659.25, 783.99, 1046.50]
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        for idx, f in enumerate(freqs):
            delay = idx * 0.055
            if t >= delay:
                lt = t - delay
                env = math.exp(-lt * 4.0) * min(1.0, lt * 60)
                val += math.sin(2 * math.pi * f * lt) * env * 0.16
        chime.append(val)
    write_wav("chime.wav", chime)

    # 4. 55s warm launch-video ambient chord bed
    dur = 55.0
    n = int(SAMPLE_RATE * dur)
    chords = [
        [261.63, 329.63, 392.00],  # C major
        [220.00, 261.63, 329.63],  # A minor
        [174.61, 220.00, 261.63],  # F major
        [196.00, 246.94, 293.66],  # G major
    ]
    bg = []
    for i in range(n):
        t = i / SAMPLE_RATE
        chord_idx = int(t / 3.75) % len(chords)
        chord_t = t % 3.75
        pad_env = math.sin(math.pi * min(1.0, chord_t / 3.75)) ** 0.45
        beat_t = t % 0.5
        pulse = 0.74 + 0.26 * math.exp(-beat_t * 6.0)
        val = 0.0
        for f in chords[chord_idx]:
            val += math.sin(2 * math.pi * f * t) * 0.026
        fade_io = min(1.0, t / 0.8) * min(1.0, (dur - t) / 1.5)
        bg.append(val * pad_env * pulse * fade_io)
    write_wav("bg_ambient.wav", bg)


SCENE_SCRIPTS = {
    "datavizai": [
        (
            "intro",
            "Stop wrestling spreadsheets. Meet DataViz AI — your autonomous AI data analyst.",
        ),
        (
            "problem",
            "Teams waste hours cleaning messy files, writing tricky SQL, and staring at static charts that never explain why numbers changed.",
        ),
        (
            "showcase",
            "Drop in any CSV or Parquet file. An autonomous ReAct agent writes, executes, and self-corrects DuckDB SQL in milliseconds, while rendering thirteen live charts and forensic root-cause answers.",
        ),
        (
            "stack",
            "Engineered with Next.js 15, FastAPI, embedded DuckDB OLAP, PostgreSQL, and Redis for sub-millisecond analytics at scale.",
        ),
        (
            "outro",
            "Upload your data, ask in plain English, and turn raw rows into executive decisions. DataViz AI.",
        ),
    ],
    "offlinedocai": [
        (
            "intro",
            "Your private documents don't belong in the cloud. Introducing OfflineDocAI.",
        ),
        (
            "problem",
            "Confidential legal, medical, and work files can't be sent to external servers—and cloud AI stops working the moment you lose signal.",
        ),
        (
            "showcase",
            "OfflineDocAI runs the entire RAG pipeline right on your Android phone. It chunks PDFs locally, blends ONNX vector search with BM25, and streams grounded answers with exact page citations—even in airplane mode.",
        ),
        (
            "stack",
            "Built from the ground up in Kotlin and C plus plus seventeen JNI, uniting Room DB, Microsoft ONNX Runtime, and llama dot cpp on ARM NEON.",
        ),
        (
            "outro",
            "Import once. Ask anything anywhere. Verified answers, one hundred percent offline.",
        ),
    ],
    "interviewai": [
        (
            "intro",
            "Reading flashcards won't pass a live interview. Meet the AI Interview Prep Platform.",
        ),
        (
            "problem",
            "Generic question lists ignore your target job description, and silent text prep never builds real spoken confidence.",
        ),
        (
            "showcase",
            "Paste any job description to generate custom questions. Practice live over real-time Vapi voice, and sharpen your speed with sixty-second, server-graded aptitude drills that never leak answers.",
        ),
        (
            "stack",
            "Powered by Next.js 15, FastAPI, Supabase Auth, OpenAI, and the Vapi Voice SDK for low-latency voice interviews and honest rubric scoring.",
        ),
        (
            "outro",
            "From job description to readiness score—walk into every interview prepared.",
        ),
    ],
}


async def synth_clip(text: str, out_path: str) -> float:
    import edge_tts

    communicate = edge_tts.Communicate(text, "en-US-AndrewNeural", rate="+5%")
    max_end_sec = 0.0
    audio_bytes = bytearray()

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            end_sec = (chunk["offset"] + chunk["duration"]) / 10_000_000.0
            if end_sec > max_end_sec:
                max_end_sec = end_sec

    with open(out_path, "wb") as f:
        f.write(audio_bytes)

    if max_end_sec <= 0.1:
        max_end_sec = max(2.5, len(text.split()) / 2.6)
    return max_end_sec


async def gen_all():
    meta = {}
    for proj_id, scenes in SCENE_SCRIPTS.items():
        proj_meta = {"scenes": [], "totalFrames": 0, "transitionFrames": TRANSITION_FRAMES}
        sum_frames = 0
        for idx, (scene_key, text) in enumerate(scenes):
            filename = f"launch_{proj_id}_{idx}_{scene_key}.mp3"
            out_path = os.path.join(OUT_DIR, filename)
            dur_sec = await synth_clip(text, out_path)
            # Account for transition overlap + breathing room
            pad_sec = 1.4 if idx == len(scenes) - 1 else 1.05
            dur_frames = math.ceil((dur_sec + pad_sec) * FPS)
            proj_meta["scenes"].append(
                {
                    "key": scene_key,
                    "file": f"audio/{filename}",
                    "durationFrames": dur_frames,
                    "voiceSec": round(dur_sec, 2),
                }
            )
            sum_frames += dur_frames
            print(f"  {proj_id}/{scene_key}: {dur_sec:.2f}s -> {dur_frames} frames")

        # TransitionSeries overlaps (N - 1) transitions
        total_frames = sum_frames - (len(scenes) - 1) * TRANSITION_FRAMES
        proj_meta["totalFrames"] = total_frames
        meta[proj_id] = proj_meta
        print(f"Total for {proj_id}: {total_frames} frames ({total_frames / FPS:.2f}s)")

    with open(META_PATH, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)
    print(f"Wrote {META_PATH}")


if __name__ == "__main__":
    gen_sfx()
    asyncio.run(gen_all())
