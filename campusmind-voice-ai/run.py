import sys
import uvicorn
import requests

def check_ollama():
    try:
        res = requests.get("http://127.0.0.1:11434/api/tags", timeout=3)
        if res.status_code == 200:
            return True
        return False
    except requests.exceptions.RequestException:
        return False

if __name__ == "__main__":
    print("==================================================")
    print("   CampusMind Voice AI - Hackathon Demo")
    print("==================================================")
    
    # 1. Check Ollama background process
    print("\n[Boot] Validating Ollama Desktop Engine...")
    if not check_ollama():
        print("[!] CRITICAL ERROR: Ollama is NOT running!")
        print("Please open the Ollama application. The SLM inference engine requires it to be active.")
        sys.exit(1)
        
    print("[OK] Ollama is completely online and responsive.")
    
    # 2. Launch Uvicorn / FastAPI
    print("\n[Boot] Pre-heating Whisper STT and Kokoro TTS models...")
    print("This first loop takes ~20 seconds to cache tensors into memory.")
    print("Starting API Server -> http://localhost:8000")
    print("==================================================")
    
    from api.server_backend import app
    uvicorn.run(app, host="0.0.0.0", port=8000)
