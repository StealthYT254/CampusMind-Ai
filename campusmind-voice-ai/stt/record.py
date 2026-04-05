import sounddevice as sd
import soundfile as sf
import os
import tempfile
import uuid

def record_audio(duration_seconds: int = 5, samplerate: int = 16000) -> str:
    print(f"[REC] Recording for {duration_seconds} seconds. Speak now...")
    # Record audio
    audio_data = sd.rec(int(duration_seconds * samplerate), samplerate=samplerate, channels=1, dtype='float32')
    sd.wait()  # Wait until recording is finished
    print("[REC] Recording complete.")
    
    # Generate unique temp file path
    temp_dir = tempfile.gettempdir()
    audio_path = os.path.join(temp_dir, f"stt_recording_{uuid.uuid4().hex}.wav")
    
    # Save the audio to a wav file
    sf.write(audio_path, audio_data, samplerate)
    return audio_path

def cleanup(audio_path: str):
    if os.path.exists(audio_path):
        os.remove(audio_path)
