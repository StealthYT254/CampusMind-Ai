from slm.engine import SLMEngine

def test_slm():
    engine = SLMEngine()

    # Test English
    print("\n--- English Test ---")
    r1 = engine.generate(
        "What time does the library close?",
        language="en"
    )
    print("Response:", r1["response"])
    print("Time:", r1["duration"], "s")

    # Test Hindi
    print("\n--- Hindi Test ---")
    r2 = engine.generate(
        "aaj mess mein dinner kab se hai?",
        language="hi"
    )
    print("Response:", r2["response"])
    print("Time:", r2["duration"], "s")

    # Test unknown (graceful fallback)
    print("\n--- Unknown Question Test ---")
    r3 = engine.generate(
        "What is the wifi password for the hostel?",
        language="en"
    )
    print("Response:", r3["response"])
    print("Time:", r3["duration"], "s")

if __name__ == "__main__":
    test_slm()
