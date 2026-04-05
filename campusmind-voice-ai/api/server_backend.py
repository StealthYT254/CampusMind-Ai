from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
import tempfile, os, shutil

from api.pipeline import CampusMindPipeline

app = FastAPI(title="CampusMind Voice AI", version="1.0")

# allow browser to call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# single shared pipeline instance (loaded once at startup)
pipeline: CampusMindPipeline = None

@app.on_event("startup")
async def startup():
    global pipeline
    print("[Server] Loading CampusMind pipeline...")
    pipeline = CampusMindPipeline()
    print("[Server] Ready.")

@app.get("/health")
async def health():
    return {"status": "ok", "model": "qwen2.5:1.5b"}

@app.post("/ask")
async def ask(audio: UploadFile = File(...), language: str = "en"):
    """
    Main endpoint -- receives audio + language, returns:
    {
      "transcript": str,
      "language":   str,
      "response":   str,
      "audio_url":  str,
      "timings":    dict
    }
    """
    if pipeline is None:
        raise HTTPException(503, "Pipeline not ready yet.")

    # save uploaded audio to temp file
    suffix = os.path.splitext(audio.filename)[-1] or ".wav"
    tmp = tempfile.NamedTemporaryFile(suffix=suffix, delete=False)
    try:
        shutil.copyfileobj(audio.file, tmp)
        tmp.close()
        result = pipeline.process(tmp.name, language=language)
    finally:
        if os.path.exists(tmp.name):
            os.remove(tmp.name)

    return JSONResponse(result)

from pydantic import BaseModel
class TextRequest(BaseModel):
    query: str
    language: str = "en"

@app.post("/ask_text")
async def ask_text(req: TextRequest):
    """Text-only endpoint for typed queries."""
    if pipeline is None:
         raise HTTPException(503, "Pipeline not ready yet.")
    
    result = pipeline.process_text(req.query, language=req.language)
    return JSONResponse(result)
@app.get("/audio/{filename}")
async def serve_audio(filename: str):
    """Serve generated TTS audio back to the browser."""
    path = os.path.join("static_audio", filename)
    if not os.path.exists(path):
        raise HTTPException(404, "Audio not found.")
    return FileResponse(path, media_type="audio/wav")

# serve frontend UI at root
app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")
