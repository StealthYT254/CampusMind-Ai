import soundfile as sf
import sounddevice as sd
import numpy as np
import tempfile
import os
import time

class Speaker:
    def __init__(self):
        self._kokoro  = None
        self._pyttsx3 = None
        print("[TTS] Speaker initialised (lazy loading).")

    def _load_kokoro(self):
        """Load Kokoro only when first needed — saves RAM at startup."""
        if self._kokoro is None:
            print("[TTS] Loading Kokoro engine...")
            from kokoro import KPipeline
            # 'a' = American English voice set
            self._kokoro = KPipeline(lang_code="a")
            print("[TTS] Kokoro ready.")
        return self._kokoro

    def _load_pyttsx3(self):
        """Load pyttsx3 for Hindi — fully offline system TTS."""
        if self._pyttsx3 is None:
            import pyttsx3
            engine = pyttsx3.init()
            engine.setProperty("rate", 155)    # slightly slower = clearer
            engine.setProperty("volume", 1.0)
            self._pyttsx3 = engine
        return self._pyttsx3

    def speak(self, text: str, language: str = "en") -> float:
        """
        Speak the given text out loud.
        language: "hi" → pyttsx3 | anything else → Kokoro
        Returns: time taken in seconds
        """
        start = time.time()

        if language == "hi":
            self._speak_hindi(text)
        else:
            self._speak_english(text)

        elapsed = round(time.time() - start, 2)
        print(f"[TTS] Spoken in {elapsed}s")
        return elapsed

    def _speak_english(self, text: str):
        """Kokoro TTS — natural English voice, fully on-device."""
        pipeline = self._load_kokoro()

        # voice: af_heart = warm American female — best for campus assistant feel
        audio_chunks = []
        for _, _, audio in pipeline(text, voice="af_heart", speed=1.0):
            audio_chunks.append(audio)

        if not audio_chunks:
            print("[TTS] Warning: no audio generated.")
            return

        # combine all chunks and play
        full_audio = np.concatenate(audio_chunks)
        sd.play(full_audio, samplerate=24000)
        sd.wait()

    def _speak_hindi(self, text: str):
        """pyttsx3 system TTS for Hindi — offline, uses Windows voice."""
        engine = self._load_pyttsx3()

        # save to temp file first then play
        # (avoids pyttsx3 threading issues on Windows)
        tmp = tempfile.NamedTemporaryFile(
            suffix=".wav", delete=False
        )
        tmp.close()

        engine.save_to_file(text, tmp.name)
        engine.runAndWait()

        # play the saved file
        data, sr = sf.read(tmp.name)
        sd.play(data, sr)
        sd.wait()
        os.remove(tmp.name)

    def speak_and_save(self, text: str, language: str, path: str) -> float:
        """
        Save response to a .wav file for the browser to play.
        Server-side only — no local speaker playback (browser handles it).
        """
        start = time.time()
        if language != "hi":
            pipeline = self._load_kokoro()
            chunks = []
            for _, _, audio in pipeline(text, voice="af_heart", speed=1.0):
                chunks.append(audio)
            if chunks:
                full = np.concatenate(chunks)
                sf.write(path, full, 24000)
            else:
                print("[TTS] Warning: no audio generated.")
        else:
            # For Hindi: save using pyttsx3
            engine = self._load_pyttsx3()
            engine.save_to_file(text, path)
            engine.runAndWait()
        elapsed = round(time.time() - start, 2)
        print(f"[TTS] Generated audio in {elapsed}s")
        return elapsed
