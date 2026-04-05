from stt.record import record_audio, cleanup
from stt.transcriber import Transcriber
from slm.engine import SLMEngine

def test_stt_slm_pipeline():
    print("=" * 45)
    print("  CampusMind: Voice → Text → Answer")
    print("  Speak in Hindi OR English!")
    print("=" * 45)

    # Step 1: record voice
    audio_path = record_audio(duration_seconds=5)

    # Step 2: transcribe
    transcriber = Transcriber()
    stt_result  = transcriber.transcribe(audio_path)
    cleanup(audio_path)

    print(f"\n[Pipeline] Heard: '{stt_result['text']}'")
    print(f"[Pipeline] Language: {stt_result['language']}")

    # Step 3: generate response
    engine     = SLMEngine()
    slm_result = engine.generate(
        user_text=stt_result["text"],
        language=stt_result["language"]
    )

    print("\n" + "=" * 45)
    print("  CAMPUS MIND SAYS:")
    print(f"  {slm_result['response']}")
    print("=" * 45)
    print(f"\nSTT took : {stt_result['duration']}s")
    print(f"SLM took : {slm_result['duration']}s")
    total = round(stt_result['duration'] + slm_result['duration'], 2)
    print(f"Total    : {total}s")

if __name__ == "__main__":
    test_stt_slm_pipeline()
