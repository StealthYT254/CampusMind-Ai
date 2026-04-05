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

# serve frontend UI at root
app.mount(
    "/static",
    StaticFiles(directory="frontend"),
    name="static"
)

# single shared pipeline instance (loaded once at startup)
pipeline: CampusMindPipeline = None

@app.on_event("startup")
async def startup():
    global pipeline
    print("[Server] Loading CampusMind pipeline...")
    pipeline = CampusMindPipeline()
    print("[Server] Ready.")

@app.get("/")
async def root():
    return FileResponse("frontend/index.html")

@app.get("/health")
async def health():
    return {"status": "ok", "model": "qwen3:0.6b"}

@app.post("/ask")
async def ask(audio: UploadFile = File(...)):
    """
    Main endpoint — receives audio, returns:
    {
      "transcript": str,
      "language":   str,
      "response":   str,
      "audio_url":  str,   ← URL to play response audio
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
        result = pipeline.process(tmp.name)
    finally:
        if os.path.exists(tmp.name):
            os.remove(tmp.name)

    return JSONResponse(result)

@app.get("/audio/{filename}")
async def serve_audio(filename: str):
    """Serve generated TTS audio back to the browser."""
    path = os.path.join("static_audio", filename)
    if not os.path.exists(path):
        raise HTTPException(404, "Audio not found.")
    return FileResponse(path, media_type="audio/wav")
