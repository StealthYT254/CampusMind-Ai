import os, uuid, time
from stt.transcriber import Transcriber
from slm.engine      import SLMEngine
from tts.speaker     import Speaker

AUDIO_OUT_DIR = "static_audio"
os.makedirs(AUDIO_OUT_DIR, exist_ok=True)

class CampusMindPipeline:
    def __init__(self):
        self.transcriber = Transcriber()
        self.engine      = SLMEngine()
        self.speaker     = Speaker()
        print("[Pipeline] All modules loaded.")

    def process(self, audio_path: str, language: str = "en") -> dict:
        timings = {}
        total_start = time.time()

        # ── Stage 1: STT ─────────────────────────────
        stt = self.transcriber.transcribe(audio_path, language=language)
        timings["stt"] = stt["duration"]

        if not stt["text"].strip():
            return {
                "transcript": "",
                "language":   language,
                "response":   "Sorry, I could not hear that clearly. Please try again.",
                "audio_url":  None,
                "timings":    timings
            }

        # ── Stage 2: SLM ─────────────────────────────
        slm = self.engine.generate(
            user_text=stt["text"],
            language=language
        )
        timings["slm"] = slm["duration"]

        # ── Stage 3: TTS -> save to file ──────────────
        filename  = f"{uuid.uuid4().hex}.wav"
        out_path  = os.path.join(AUDIO_OUT_DIR, filename)

        tts_start = time.time()
        self.speaker.speak_and_save(
            text=slm["response"],
            language=language,
            path=out_path
        )
        timings["tts"] = round(time.time() - tts_start, 2)

        timings["total"] = round(time.time() - total_start, 2)

        return {
            "transcript": stt["text"],
            "language":   language,
            "response":   slm["response"],
            "audio_url":  f"/audio/{filename}",
            "timings":    timings
        }

    def process_text(self, text: str, language: str = "en") -> dict:
        timings = {}
        total_start = time.time()

        # ── Stage 2: SLM ─────────────────────────────
        slm = self.engine.generate(
            user_text=text,
            language=language
        )
        timings["slm"] = slm["duration"]

        # ── Stage 3: TTS -> save to file ──────────────
        filename  = f"{uuid.uuid4().hex}.wav"
        out_path  = os.path.join(AUDIO_OUT_DIR, filename)

        tts_start = time.time()
        self.speaker.speak_and_save(
            text=slm["response"],
            language=language,
            path=out_path
        )
        timings["tts"] = round(time.time() - tts_start, 2)

        timings["total"] = round(time.time() - total_start, 2)

        return {
            "transcript": text,
            "language":   language,
            "response":   slm["response"],
            "audio_url":  f"/audio/{filename}",
            "timings":    timings
        }
