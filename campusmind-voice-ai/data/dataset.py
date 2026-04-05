import os, json

# ── Raw campus Q&A pairs ─────────────────────────────────────────
# Format: (question, answer, language)
# "hi" = Hindi pair | "en" = English pair | "bi" = both languages
QA_PAIRS = [
    # Mess & food
    ("What time does the mess open for breakfast?",
     "Breakfast is served from 7:30 AM to 9:30 AM every day.",
     "en"),
    ("Mess mein lunch kab milta hai?",
     "Lunch mess mein dopahar 12 baje se 2 baje tak milta hai.",
     "hi"),
    ("When does dinner end at the mess?",
     "Dinner at the mess ends at 9:30 PM. Go before that!",
     "en"),
    ("Kya Sunday ko mess band rehta hai?",
     "Nahi, mess Sunday ko bhi khula rehta hai, timings same hi hain.",
     "hi"),
    ("Is there a canteen apart from the mess?",
     "Yes, the canteen near B block is open from 8 AM to 10 PM.",
     "en"),

    # Blocks & navigation
    ("Where is the admin block?",
     "The admin block is Block A on the ground floor.",
     "en"),
    ("Library kahan hai aur kab tak khuli rehti hai?",
     "Library Block C ke paas hai. Weekdays mein raat 11 baje tak aur weekends mein shaam 6 baje tak khuli rehti hai.",
     "hi"),
    ("Which block are the CSE departments in?",
     "The CSE department is located in the E block academic zone.",
     "en"),
    ("Medical centre kahan hai?",
     "Medical centre Q block ke paas hai aur yeh 24 ghante khula rehta hai.",
     "hi"),
    ("Where can I find an ATM on campus?",
     "There are ATMs near the main gate and also near P block hostel.",
     "en"),

    # Hostel
    ("Hostel blocks kaunse hain?",
     "Boys hostel P aur Q block mein hai, girls hostel R block mein hai.",
     "hi"),
    ("What is the hostel curfew timing?",
     "Hostel curfew is at 10 PM. Make sure you are back before that.",
     "en"),
    ("Hostel mein WiFi ka password kya hai?",
     "WiFi ke liye CU_Student network se connect karo apne UID aur portal password se.",
     "hi"),

    # Exams & academics
    ("How do I check my exam schedule?",
     "You can check your exam schedule on the CU portal at cuchd.in under the academics section.",
     "en"),
    ("Result kab aata hai?",
     "Result CU portal par declare hota hai. Notification email par bhi aati hai.",
     "hi"),
    ("Where do I pay my semester fee?",
     "You can pay fees online through the student portal or at the cash counter in Block A.",
     "en"),
    ("Attendance kitni honi chahiye?",
     "Minimum 75 percent attendance compulsory hai, warna detained ho sakte ho.",
     "hi"),

    # WiFi & tech
    ("How do I connect to campus WiFi?",
     "Connect to the CU_Student network and log in with your university UID and password.",
     "en"),
    ("Internet slow chal raha hai, kya karein?",
     "Network helpdesk Block A mein hai. Tum IT support ko ticket bhi raise kar sakte ho portal se.",
     "hi"),

    # Events & clubs
    ("Where can I find information about campus events?",
     "Campus events are announced on the CU notice board and the official Instagram page.",
     "en"),
    ("Technical clubs kaise join karein?",
     "Technical clubs join karne ke liye IEDC ya phir department notice boards check karo. Inductions semester start mein hote hain.",
     "hi"),
    ("Is there a sports facility on campus?",
     "Yes, there is a sports complex with a gym, basketball court, and cricket ground near the hostel zone.",
     "en"),

    # General help
    ("I lost my ID card, what do I do?",
     "Report to the admin office in Block A immediately. They will issue a duplicate card.",
     "en"),
    ("Agar koi emergency ho toh kya karein?",
     "Emergency mein medical centre call karo jo 24/7 available hai, ya phir hostel warden ko inform karo.",
     "hi"),
    ("Who do I contact for academic issues?",
     "For academic issues contact your faculty mentor first, then the department head in your block.",
     "en"),
]

def make_oumi_record(question: str, answer: str) -> dict:
    return {
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are CampusMind, a helpful voice assistant for "
                    "Chandigarh University students. Answer clearly and "
                    "briefly in 1-2 spoken sentences. Match the language "
                    "of the question — reply in Hindi if asked in Hindi."
                )
            },
            {
                "role": "user",
                "content": question
            },
            {
                "role": "assistant",
                "content": answer
            }
        ]
    }

def build_dataset(output_path: str = "data/campus_qa.jsonl"):
    os.makedirs("data", exist_ok=True)
    records = [make_oumi_record(q, a) for q, a, _ in QA_PAIRS]

    with open(output_path, "w", encoding="utf-8") as f:
        for rec in records:
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")

    print(f"Dataset saved: {output_path}")
    print(f"Total records: {len(records)}")
    return output_path

if __name__ == "__main__":
    build_dataset()
