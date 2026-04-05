import time
from faster_whisper import WhisperModel

class Transcriber:
    def __init__(self, model_size="tiny"):
        print(f"[STT] Loading Whisper model ({model_size})...")
        # Using CPU + int8 for max compatibility.
        # 'tiny' is ~3x faster than 'base' on CPU — ideal for real-time demo.
        self.model = WhisperModel(model_size, device="cpu", compute_type="int8")
        print("[STT] Whisper model loaded!")

    def transcribe(self, audio_path: str, language: str = "en"):
        print(f"[STT] Transcribing audio file... (lang={language})")
        start_time = time.time()

        # Speed optimizations applied:
        #   language=forced      -> skips auto-detection (unreliable on tiny model)
        #   beam_size=1          -> greedy decoding, ~2-3x faster than beam_size=5
        #   vad_filter=True      -> strips silence, less audio to process
        #   condition_on_previous_text=False -> avoids re-processing overhead
        #   without_timestamps=True         -> skips timestamp computation
        segments, info = self.model.transcribe(
            audio_path,
            language=language,
            beam_size=1,
            vad_filter=True,
            vad_parameters=dict(min_silence_duration_ms=300),
            condition_on_previous_text=False,
            without_timestamps=True,
        )

        # Faster-whisper returns a generator, so we iterate through segments
        text = " ".join([segment.text for segment in segments])

        duration = round(time.time() - start_time, 2)
        print(f"[STT] Transcribed in {duration}s | lang={language} | text={text.strip()[:80]}")

        return {
            "text": text.strip(),
            "language": language,
            "duration": duration
        }
