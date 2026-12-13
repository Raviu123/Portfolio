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
    # 1. Soft transition whoosh (0.45s)
    dur = 0.45
    n = int(SAMPLE_RATE * dur)
    whoosh = []
    prev = 0.0
    for i in range(n):
        t = i / n
        env = math.sin(math.pi * t) ** 1.6
        noise = random.uniform(-1.0, 1.0)
        alpha = 0.04 + 0.16 * math.sin(math.pi * t)
        prev = prev + alpha * (noise - prev)
        whoosh.append(prev * env * 0.4)
    write_wav("whoosh.wav", whoosh)

    # 2. Clean UI pop (0.14s)
    dur = 0.14
    n = int(SAMPLE_RATE * dur)
    pop = []
    phase = 0.0
    for i in range(n):
        t = i / n
        freq = 540 * math.exp(-t * 5.0) + 180
        phase += 2 * math.pi * freq / SAMPLE_RATE
        env = math.exp(-t * 18.0) * min(1.0, t * 25)
        pop.append(math.sin(phase) * env * 0.3)
    write_wav("pop.wav", pop)

    # 3. Warm promo chime (0.9s)
    dur = 0.9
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
                env = math.exp(-lt * 4.2) * min(1.0, lt * 60)
                val += math.sin(2 * math.pi * f * lt) * env * 0.16
        chime.append(val)
    write_wav("chime.wav", chime)

    # 4. 50s subtle ambient promo chord bed
    dur = 50.0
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
        pulse = 0.72 + 0.28 * math.exp(-beat_t * 6.0)
        val = 0.0
        for f in chords[chord_idx]:
            val += math.sin(2 * math.pi * f * t) * 0.028
        fade_io = min(1.0, t / 0.8) * min(1.0, (dur - t) / 1.5)
        bg.append(val * pad_env * pulse * fade_io)
    write_wav("bg_ambient.wav", bg)


SCENE_SCRIPTS = {
    "datavizai": [
        ("intro", "Meet DataViz AI — your autonomous AI data analyst."),
        (
            "problem",
            "Teams waste hours cleaning spreadsheets, writing tricky SQL, and switching tools just to find out why metrics changed.",
        ),
        (
            "built",
            "DataViz AI solves this in one workspace. Drop in any dataset, and an autonomous ReAct agent writes, executes, and self-corrects DuckDB SQL in milliseconds.",
        ),
        (
            "tech",
            "Powered by Next.js 15, FastAPI, DuckDB, PostgreSQL, and Redis, it renders thirteen interactive charts and streams forensic root-cause insights.",
        ),
        (
            "flow",
            "Upload your data, ask in plain English, and turn raw numbers into executive decisions.",
        ),
    ],
    "offlinedocai": [
        (
            "intro",
            "Introducing OfflineDocAI — a one hundred percent offline, privacy-first document assistant for Android.",
        ),
        (
            "problem",
            "Confidential legal, medical, and work files cannot be uploaded to cloud AI, and cloud assistants fail completely without internet.",
        ),
        (
            "built",
            "OfflineDocAI runs the entire RAG pipeline locally on your phone, blending semantic vector search with keyword matching for accurate, grounded answers.",
        ),
        (
            "tech",
            "Built with Kotlin, a C plus plus seventeen JNI bridge, Microsoft ONNX Runtime, and llama dot cpp, it runs quantized language models right on-device.",
        ),
        (
            "flow",
            "Import any PDF or Word file once, ask questions anywhere—even in airplane mode—and get verified page citations.",
        ),
    ],
    "interviewai": [
        (
            "intro",
            "Welcome to the AI Interview Prep Platform — built to make candidates truly interview-ready.",
        ),
        (
            "problem",
            "Generic question lists ignore your target job description, and silent flashcards never prepare you for live spoken interviews.",
        ),
        (
            "built",
            "Paste any job description to generate custom questions, practice live over real-time AI voice, and train on server-graded aptitude drills.",
        ),
        (
            "tech",
            "Built with Next.js 15, FastAPI, Supabase, OpenAI, and the Vapi Voice SDK for low-latency spoken conversations and secure scoring.",
        ),
        (
            "flow",
            "From job description to rubric-graded feedback, master every interview with confidence.",
        ),
    ],
}


async def synth_clip(text: str, out_path: str) -> float:
    import edge_tts

    communicate = edge_tts.Communicate(text, "en-US-AndrewNeural", rate="+4%")
    max_end_sec = 0.0
    audio_bytes = bytearray()

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            # offset & duration are in 100-nanosecond ticks
            end_sec = (chunk["offset"] + chunk["duration"]) / 10_000_000.0
            if end_sec > max_end_sec:
                max_end_sec = end_sec

    with open(out_path, "wb") as f:
        f.write(audio_bytes)

    # Fallback estimate if WordBoundary was absent
    if max_end_sec <= 0.1:
        max_end_sec = max(2.5, len(text.split()) / 2.6)
    return max_end_sec


async def gen_all():
    meta = {}
    for proj_id, scenes in SCENE_SCRIPTS.items():
        proj_meta = {"scenes": [], "totalFrames": 0}
        cursor_frame = 0
        for idx, (scene_key, text) in enumerate(scenes):
            filename = f"voice_{proj_id}_{idx}_{scene_key}.mp3"
            out_path = os.path.join(OUT_DIR, filename)
            dur_sec = await synth_clip(text, out_path)
            # Add natural 0.55s breathing room (1.1s on final outro)
            pad_sec = 1.2 if idx == len(scenes) - 1 else 0.55
            dur_frames = math.ceil((dur_sec + pad_sec) * FPS)
            proj_meta["scenes"].append(
                {
                    "key": scene_key,
                    "file": f"audio/{filename}",
                    "startFrame": cursor_frame,
                    "durationFrames": dur_frames,
                    "voiceSec": round(dur_sec, 2),
                }
            )
            cursor_frame += dur_frames
            print(f"  {proj_id}/{scene_key}: {dur_sec:.2f}s -> {dur_frames} frames")

        proj_meta["totalFrames"] = cursor_frame
        meta[proj_id] = proj_meta
        print(f"Total for {proj_id}: {cursor_frame} frames ({cursor_frame / FPS:.2f}s)")

    with open(META_PATH, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)
    print(f"Wrote {META_PATH}")


if __name__ == "__main__":
    gen_sfx()
    asyncio.run(gen_all())
