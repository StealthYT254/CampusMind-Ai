import ollama
import time
from slm.prompt import build_system_prompt, build_user_prompt

# Changed to qwen2.5:1.5b as requested
MODEL_NAME = "qwen2.5:1.5b"

class SLMEngine:
    def __init__(self, model: str = MODEL_NAME):
        self.model = model
        print(f"[SLM] Engine ready -> model: {self.model}")

    def generate(self, user_text: str, language: str = "en") -> dict:
        """
        Send transcribed text to the SLM and get a campus-aware response.
        language: detected language code from Whisper ("hi" or "en")
        Returns: { "response": str, "duration": float }
        """
        system_prompt = build_system_prompt(language)
        user_prompt   = build_user_prompt(user_text, language)

        start = time.time()

        result = ollama.chat(
            model=self.model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user",   "content": user_prompt}
            ],
            options={
                "temperature": 0.3,   # low = more factual, less creative
                "num_predict": 60,    # keep responses short for voice (2 sentences max)
                "top_p": 0.9,
            }
        )

        response_text = result["message"]["content"].strip()
        elapsed = round(time.time() - start, 2)

        print(f"[SLM] Response in {elapsed}s")
        print(f"[SLM] >> {response_text}")

        return {
            "response": response_text,
            "duration": elapsed
        }
