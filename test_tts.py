from tts.speaker import Speaker

def test_tts():
    speaker = Speaker()

    print("\n--- English voice test ---")
    speaker.speak(
        "Hello! The library at Chandigarh University is open until 11 PM on weekdays.",
        language="en"
    )

    print("\n--- Hindi voice test ---")
    speaker.speak(
        "Aaj dinner saat baje se shuru hoga aur saade nau baje band ho jaayega.",
        language="hi"
    )

    print("\n--- Short reply test (realistic campus query) ---")
    speaker.speak(
        "The mess closes at 9:30 PM. Make sure you head there before that!",
        language="en"
    )

    print("\nAll TTS tests done!")

if __name__ == "__main__":
    test_tts()
