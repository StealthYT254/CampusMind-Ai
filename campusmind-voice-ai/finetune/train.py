"""
CampusMind fine-tuning with Oumi + LoRA
Optimised for CPU-only machines (i5, 8GB RAM)
Run: python finetune/train.py
"""
import subprocess, sys, os

def run_oumi_train():
    config_path = "finetune/config.yaml"

    if not os.path.exists(config_path):
        print(f"[ERROR] Config not found: {config_path}")
        sys.exit(1)

    print("=" * 50)
    print("  CampusMind — Oumi LoRA Fine-tuning")
    print("  This will take 15-40 min on CPU.")
    print("  Go grab chai.")
    print("=" * 50)

    cmd = [sys.executable, "-m", "oumi", "train", "-c", config_path]
    result = subprocess.run(cmd, check=True)

    if result.returncode == 0:
        print("\n[SUCCESS] Fine-tuning complete!")
        print("Model saved to: models/campusmind-lora/")
    else:
        print("\n[ERROR] Training failed. Check logs above.")

if __name__ == "__main__":
    # generate dataset first if not present
    if not os.path.exists("data/campus_qa.jsonl"):
        print("[INFO] Dataset not found. Generating...")
        from data.dataset import build_dataset
        build_dataset()

    run_oumi_train()
