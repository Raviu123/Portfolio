import asyncio
import math
import os
import random
import struct
import subprocess
import wave

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
os.makedirs(OUT_DIR, exist_ok=True)

SAMPLE_RATE = 44100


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
    # 1. Soft transition whoosh (0.45s filtered noise sweep)
    dur = 0.45
    n = int(SAMPLE_RATE * dur)
    whoosh = []
    prev = 0.0
    for i in range(n):
        t = i / n
        env = math.sin(math.pi * t) ** 1.6
        noise = random.uniform(-1.0, 1.0)
        # simple lowpass that opens in the middle
        alpha = 0.04 + 0.16 * math.sin(math.pi * t)
        prev = prev + alpha * (noise - prev)
        whoosh.append(prev * env * 0.45)
    write_wav("whoosh.wav", whoosh)

    # 2. Clean UI pop (0.14s pitch-drop sine)
    dur = 0.14
    n = int(SAMPLE_RATE * dur)
    pop = []
    phase = 0.0
    for i in range(n):
        t = i / n
        freq = 540 * math.exp(-t * 5.0) + 180
        phase += 2 * math.pi * freq / SAMPLE_RATE
        env = math.exp(-t * 18.0) * min(1.0, t * 25)
        pop.append(math.sin(phase) * env * 0.35)
    write_wav("pop.wav", pop)

    # 3. Warm promo chime (0.9s major triad shimmer)
    dur = 0.9
    n = int(SAMPLE_RATE * dur)
    chime = []
    freqs = [523.25, 659.25, 783.99, 1046.50]  # C5, E5, G5, C6
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        for idx, f in enumerate(freqs):
            delay = idx * 0.055
            if t >= delay:
                lt = t - delay
                env = math.exp(-lt * 4.2) * min(1.0, lt * 60)
                val += math.sin(2 * math.pi * f * lt) * env * 0.18
        chime.append(val)
    write_wav("chime.wav", chime)

    # 4. Subtle 30s ambient promo chord bed (warm, low volume)
    dur = 30.0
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
        # Subtle rhythmic pulse every 0.5s (120 BPM)
        beat_t = t % 0.5
        pulse = 0.72 + 0.28 * math.exp(-beat_t * 6.0)
        val = 0.0
        for f in chords[chord_idx]:
            val += math.sin(2 * math.pi * f * t) * 0.032
        fade_io = min(1.0, t / 0.8) * min(1.0, (dur - t) / 1.2)
        bg.append(val * pad_env * pulse * fade_io)
    write_wav("bg_ambient.wav", bg)


SCRIPTS = {
    "datavizai": (
        "Meet DataViz AI — your autonomous AI data analyst. "
        "Teams waste hours cleaning spreadsheets, writing tricky SQL, and switching between BI tools just to find out why metrics changed. "
        "DataViz AI solves this in one workspace. Upload any CSV, Excel, or Parquet file, and an autonomous ReAct agent writes, runs, and self-corrects DuckDB SQL in milliseconds. "
        "Powered by Next.js 15, FastAPI, DuckDB, PostgreSQL, and Redis, it builds thirteen interactive charts and streams forensic root-cause reports automatically. "
        "Upload your data, ask in plain English, and turn raw numbers into executive decisions."
    ),
    "offlinedocai": (
        "Introducing OfflineDocAI — a one hundred percent offline, privacy-first document assistant for Android. "
        "Confidential legal, medical, and work files can't be uploaded to cloud AI, and cloud assistants fail completely without internet. "
        "OfflineDocAI runs the entire RAG pipeline directly on your phone. Built with Kotlin, a C plus plus seventeen JNI bridge, ONNX Runtime, and llama dot cpp, it indexes documents locally and blends semantic and keyword search. "
        "Import any PDF or Word file once, ask questions anywhere—even in airplane mode—and get fast answers with verified page citations."
    ),
    "interviewai": (
        "Welcome to the AI Interview Prep Platform — built to make candidates truly interview-ready. "
        "Generic question lists don't match your target job description, and silent flashcards never prepare you for live spoken interviews. "
        "Just paste any job description, and FastAPI with OpenAI generates tailored technical and behavioral questions. Practice live over real-time voice using Vapi, or sharpen your speed with server-graded, sixty-second aptitude drills backed by Next.js 15 and Supabase. "
        "From job description to rubric-graded feedback, master every interview with confidence."
    ),
}


async def gen_voiceovers():
    try:
        import edge_tts

        for name, text in SCRIPTS.items():
            out_path = os.path.join(OUT_DIR, f"voice_{name}.mp3")
            communicate = edge_tts.Communicate(text, "en-US-AndrewNeural", rate="+4%")
            await communicate.save(out_path)
            print(f"Generated neural voiceover: {out_path}")
        return True
    except Exception as e:
        print(f"edge_tts failed ({e}), falling back to Windows SAPI...")
        return False


def gen_voiceovers_sapi():
    for name, text in SCRIPTS.items():
        out_path = os.path.join(OUT_DIR, f"voice_{name}.wav").replace("\\", "/")
        safe_text = text.replace("'", "''")
        ps_cmd = (
            "Add-Type -AssemblyName System.Speech; "
            "$s = New-Object System.Speech.Synthesis.SpeechSynthesizer; "
            "$s.Rate = 1; "
            f"$s.SetOutputToWaveFile('{out_path}'); "
            f"$s.Speak('{safe_text}'); "
            "$s.Dispose();"
        )
        subprocess.run(["powershell", "-Command", ps_cmd], check=True)
        print(f"Generated SAPI voiceover: {out_path}")


if __name__ == "__main__":
    gen_sfx()
    ok = asyncio.run(gen_voiceovers())
    if not ok:
        gen_voiceovers_sapi()
