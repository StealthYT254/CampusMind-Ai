"""
Tests the fine-tuned model against the base model
to prove fine-tuning actually worked.
"""
from transformers import AutoTokenizer, AutoModelForCausalLM
from peft import PeftModel
import torch

BASE_MODEL  = "Qwen/Qwen2.5-0.5B-Instruct"
LORA_PATH   = "models/campusmind-lora"

SYSTEM = ("You are CampusMind, a helpful voice assistant for "
          "Chandigarh University students. Answer in 1-2 sentences.")

TEST_QUESTIONS = [
    ("What time does the mess serve dinner?", "en"),
    ("Library kab tak khuli rehti hai?",       "hi"),
    ("Where is the medical centre?",           "en"),
    ("Hostel curfew kab hai?",                 "hi"),
]

def ask(model, tokenizer, question: str) -> str:
    messages = [
        {"role": "system",    "content": SYSTEM},
        {"role": "user",      "content": question}
    ]
    text = tokenizer.apply_chat_template(
        messages, tokenize=False, add_generation_prompt=True
    )
    inputs = tokenizer(text, return_tensors="pt")
    with torch.no_grad():
        out = model.generate(
            **inputs,
            max_new_tokens=60,
            temperature=0.3,
            do_sample=True,
            pad_token_id=tokenizer.eos_token_id
        )
    decoded = tokenizer.decode(out[0], skip_special_tokens=True)
    return decoded.split("assistant")[-1].strip()

def verify():
    print("Loading tokenizer...")
    tok = AutoTokenizer.from_pretrained(BASE_MODEL)

    print("Loading base model...")
    base = AutoModelForCausalLM.from_pretrained(
        BASE_MODEL, torch_dtype=torch.float32
    )

    print("Loading fine-tuned LoRA weights...")
    finetuned = PeftModel.from_pretrained(base, LORA_PATH)
    finetuned.eval()

    print("\n" + "=" * 55)
    print("  Base vs Fine-tuned comparison")
    print("=" * 55)

    for question, lang in TEST_QUESTIONS:
        print(f"\nQ: {question}")
        base_ans = ask(base,      tok, question)
        ft_ans   = ask(finetuned, tok, question)
        print(f"  Base model   : {base_ans[:120]}")
        print(f"  Fine-tuned   : {ft_ans[:120]}")
        print("-" * 55)

if __name__ == "__main__":
    verify()
