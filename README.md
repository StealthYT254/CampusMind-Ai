# 🎙️ CampusMind Voice AI

**CampusMind Voice AI** is a fully offline, real-time voice assistant built exclusively for **Chandigarh University (CU)**. It allows students to ask campus-related questions in English or Hindi and receive immediate, synthesized voice responses, without ever needing an internet connection.

Built as a Hackathon demonstration, this project showcases low-latency inference using hyper-optimized local AI models.

---

## ⚡ Key Features

- **100% Offline Architecure**: No external API calls to OpenAI or Google. Everything runs locally, guaranteeing absolute data privacy and zero cloud costs.
- **Bilingual STT (Speech-to-Text)**: Automatically processes and transcribes recorded audio in both English (`en`) and Hindi (`hi`) using a highly tuned `faster-whisper` engine.
- **Sub-Second SLM (Small Language Model)**: Generates accurate answers using the locally hosted **Qwen2.5 1.5B** model via the Ollama desktop engine.
- **On-Device TTS (Text-to-Speech)**: Synthesizes responses into natural-sounding American English (via **Kokoro**) or Hindi (via system-level **pyttsx3**).
- **Glassmorphism UI**: A sleek, beautifully animated modern web interface that communicates with the local backend in real-time.

---

## 🏗️ Architecture Stack

1. **Frontend**: HTML5, Vanilla JavaScript, CSS3 (System Offline Fonts)
2. **Backend**: FastAPI Web Server (Python)
3. **Speech-to-Text Engine**: `faster-whisper` (`tiny` model with greedy decoding)
4. **Inference Engine**: Qwen 2.5 (1.5 Billion parameters)
5. **Text-to-Speech Engine**: Kokoro (`af_heart` voice profile) + SAPI5 Windows Engine

---

## 🚀 How to Run Locally

Because of the heavy dependency on OS-level audio drivers and GPU/CPU inference, the application must be run on the local machine rather than a serverless platform (like Vercel).

### Prerequisites
1. **Python 3.10+** installed.
2. **Ollama** installed and running (`qwen2.5:1.5b` model must be pulled).
3. **C++ Build Tools** (for Kokoro audio processing dependencies).

### Installation & Execution

1. Clone this repository to your local machine.
2. Open a terminal in the root directory and start the engine:
   ```bash
   python run.py
   ```
3. The server will cache the STT and TTS models into active memory (takes ~15 seconds on boot).
4. Open your browser and navigate to:
   ```text
   http://localhost:8000
   ```
5. Select your language (English or Hindi), click the microphone, and begin speaking! 

---

## ⏱️ Latency & Optimizations

To ensure this model is responsive enough for a live Demo, significant pipeline optimizations were implemented:
- **Whisper constraints**: `beam_size` reduced from 5 to 1 (greedy decoding) representing an ~2-3x speedup. Discarded timestamps and previous text conditioning. 
- **Hard-coded routing**: UI language toggle completely bypasses LLM language auto-detection, speeding up transcription mapping.
- **SLM limitation**: `num_predict` capped at 60 tokens to keep AI responses conversational and avoid blocking TTS engine cycles.

*Built for Hackathon 2026.*
