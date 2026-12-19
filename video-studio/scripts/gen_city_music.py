import math
import os
import struct
import subprocess
import wave

BASE_DIR = os.path.join(os.path.dirname(__file__), "..", "..")
OUT_DIR = os.path.join(BASE_DIR, "public", "audio")
os.makedirs(OUT_DIR, exist_ok=True)

WAV_PATH = os.path.join(OUT_DIR, "ambient-city.wav")
MP3_PATH = os.path.join(OUT_DIR, "ambient-city.mp3")
FFMPEG = os.path.join(
    BASE_DIR,
    "video-studio",
    "node_modules",
    "@remotion",
    "compositor-win32-x64-msvc",
    "ffmpeg.exe",
)

SR = 44100
DUR = 24.0  # 4 chords x 6s each = 24s seamless loop

# Warm chill jazz/lo-fi progression: Fmaj7 -> Em7 -> Dm9 -> Cmaj7
CHORDS = [
    [174.61, 220.00, 261.63, 329.63, 392.00],  # Fmaj9
    [164.81, 196.00, 246.94, 293.66, 392.00],  # Em7
    [146.83, 174.61, 220.00, 261.63, 329.63],  # Dm9
    [130.81, 164.81, 196.00, 246.94, 293.66],  # Cmaj9
]


def synth():
    n = int(SR * DUR)
    samples = []
    for i in range(n):
        t = i / SR
        chord_idx = int(t / 6.0) % len(CHORDS)
        lt = t % 6.0
        # Gentle Rhodes-style attack & warm sustain
        attack = min(1.0, lt / 0.18)
        release = min(1.0, (6.0 - lt) / 0.6)
        env = attack * release

        # Subtle vibrato/chorus feel
        vib = 1.0 + 0.0018 * math.sin(2 * math.pi * 3.2 * t)
        val = 0.0
        chord = CHORDS[chord_idx]
        for idx, f in enumerate(chord):
            # Soft arpeggiated entry per note
            note_delay = idx * 0.08
            if lt >= note_delay:
                nt = lt - note_delay
                n_att = min(1.0, nt / 0.12)
                # Fundamental + gentle 2nd harmonic
                val += (
                    math.sin(2 * math.pi * f * vib * t) * 0.11
                    + math.sin(2 * math.pi * f * 2.0 * t) * 0.018 * math.exp(-nt * 1.4)
                ) * n_att

        # Warm soft sub-bass pulse on beat (every 1.5s)
        beat_t = t % 1.5
        bass_f = chord[0] * 0.5
        bass_env = math.exp(-beat_t * 1.6) * min(1.0, beat_t / 0.04)
        val += math.sin(2 * math.pi * bass_f * t) * bass_env * 0.12

        # Seamless loop crossfade at start/end edges
        edge = min(1.0, t / 0.25) * min(1.0, (DUR - t) / 0.25)
        samples.append(val * env * edge * 0.55)

    with wave.open(WAV_PATH, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        buf = bytearray()
        for s in samples:
            c = max(-1.0, min(1.0, s))
            buf.extend(struct.pack("<h", int(c * 32767)))
        wf.writeframes(bytes(buf))

    subprocess.run(
        [FFMPEG, "-y", "-i", WAV_PATH, "-codec:a", "libmp3lame", "-b:a", "128k", MP3_PATH],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    os.remove(WAV_PATH)
    print(f"Created {MP3_PATH} ({os.path.getsize(MP3_PATH)} bytes)")


if __name__ == "__main__":
    synth()
