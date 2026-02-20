import json
from fastapi import FastAPI, Request, HTTPException,Body
from fastapi.middleware.cors import CORSMiddleware
from firebase_admin_setup import verify_token
from pymongo import MongoClient
from openai import OpenAI
from dotenv import load_dotenv
import os

# Load environment variables FIRST
load_dotenv()

# Get Mongo URL from .env
MONGO_URL = os.getenv("MONGO_URL")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")

if not MONGO_URL:
    raise Exception("MONGO_URL not found in .env file")
if not OPENAI_API_KEY:
    raise Exception("OPENAI_API_KEY missing")

# Create FastAPI app
app = FastAPI()

# CORS Middleware (for React Vite frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        frontend_url,
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB Connection
client = MongoClient(MONGO_URL)
db = client.quiz_app

openai_client = OpenAI(api_key=OPENAI_API_KEY)


# -----------------------
# Root Route
# -----------------------
@app.get("/")
def home():
    return {"message": "Welcome to FunQuize Backend 🚀"}


# -----------------------
# Health Check Route
# -----------------------
@app.get("/health")
def health():
    try:
        db.list_collection_names()
        return {"status": "MongoDB Connected ✅"}
    except Exception as e:
        return {"status": "MongoDB Connection Failed ❌", "error": str(e)}


# -----------------------
# Login Route
# -----------------------
@app.post("/login")
async def login(request: Request):

    auth_header = request.headers.get("Authorization")

    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid authorization header")

    token = auth_header.split(" ")[1]

    try:
        decoded = verify_token(token)

        user_id = decoded["uid"]
        name = decoded.get("name")
        email = decoded.get("email")
        profile_url = decoded.get("picture")  # 🔥 Get profile image

    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")

    existing_user = db.users.find_one({"_id": user_id})

    if not existing_user:
        db.users.insert_one({
            "_id": user_id,
            "name": name,
            "email": email,
            "profileUrl": profile_url,
            "courseProgress": {
                "maths": 0,
                "science": 0,
                "english": 0,
                "tamil": 0
            },
            "scores": {
                "maths": 0,
                "science": 0,
                "english": 0,
                "tamil": 0
            }
        })


        return {
            "success": True,
            "message": "User created and login successful 🎉",
            "user": {
                "id": user_id,
                "name": name,
                "email": email,
                "profileUrl": profile_url
            }
        }

    return {
        "success": True,
        "message": "Login successful ✅",
        "user": {
            "id": user_id,
            "name": existing_user.get("name"),
            "email": existing_user.get("email"),
            "profileUrl": existing_user.get("profileUrl")
        }
    }

@app.get("/userprogress")
async def get_user(request: Request):

    # Extract Authorization header
    auth_header = request.headers.get("Authorization")

    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid authorization header")

    token = auth_header.split(" ")[1]

    try:
        decoded = verify_token(token)
        user_id = decoded["uid"]
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")

    # Find user in MongoDB
    user = db.users.find_one({"_id": user_id})

    if not user:
        raise HTTPException(status_code=404, detail=user_id)

    return {
        "success": True,
        "user": {
            "courseProgress": user.get("courseProgress", {}),
            "scores": user.get("scores", []),
            "name": user.get("name"),
            "photoUrl": user.get("profileUrl")
        }
    }


def get_level(quiz_number):
    if quiz_number <= 100:
        return "Beginner"
    elif quiz_number <= 200:
        return "Intermediate"
    else:
        return "Expert"
    
def generate_questions(subject, level):

    prompt = f"""
        You are a quiz generator for children.

        Generate exactly 10 multiple choice questions.

        Subject: {subject}
        Difficulty Level: {level}

        Follow these strict rules:

        For Maths:
        - Beginner → Simple addition and subtraction (numbers 1–20).
        - Intermediate → Missing numbers, simple multiplication, small division (no remainders).
        - Expert → Word problems, mixed operations (+, −, ×, ÷), logical thinking.

        For English:
        - Beginner → Identify alphabets, simple spelling, vowel recognition.
        - Intermediate → Missing letters in words, simple grammar, plural forms.
        - Expert → Sentence correction, synonyms, antonyms, simple comprehension.

        For Tamil:

        - Beginner →
        Use very simple letter-to-word association questions.
        Pattern examples:
        • "அ எழுத்தால் தொடங்கும் சொல் எது?"
        • "அம்மா என்ற சொல்லின் முதல் எழுத்து எது?"

        Use common child-friendly words:
        அம்மா, அப்பா, நாய், பூ, கல், மரம், பால், வீடு.

        Do NOT generate abstract or unclear questions.
        Do NOT ask meaningless questions like "இந்த எழுத்து என்ன?" without context.

        - Intermediate →
        Use simple missing-letter questions in common Tamil words.
        Example patterns:
        • "ம__ம் (correct missing letter?)"
        • "பா__ல் (correct missing letter?)"
  
        Or simple meaning-based questions:
        • "'நாய்' என்பதன் பொருள் என்ன?"

        Keep vocabulary easy and suitable for children.

        - Expert →
        Use simple sentence completion questions.
        Example:
        • "நாய் ___ ஓடுகிறது."
        • "அவன் பள்ளிக்கு ___ செல்கிறான்."
        Or basic grammar questions:
        • Identify correct word usage.
        • Choose correct tense or form.

        For Science:
        - Beginner → Basic facts (animals, plants, body parts, colors).
        - Intermediate → Simple reasoning (Why plants need water, simple experiments).
        - Expert → Cause and effect, basic scientific thinking, real-world examples.

        Rules:
        - Questions must match the difficulty exactly.
        - No advanced content for Beginner.
        - No too-simple content for Expert.
        - Questions must be suitable for ages 8–14.
        - Keep language simple and clear.

        Return strictly in this JSON format:

        {{
          "questions": [
            {{
              "question": "Question text",
              "options": ["Option A", "Option B", "Option C", "Option D"],
              "correctAnswer": 1
            }}
          ]
        }}

        Return only valid JSON.
        Do not include explanations.
        """


    response = openai_client.chat.completions.create(
        model="gpt-4o-mini",   # safer + cheaper
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7,
        response_format={"type": "json_object"}  # 🔥 FORCE JSON
    )

    content = response.choices[0].message.content

    data = json.loads(content)

    return data["questions"]   # return only the array

    
@app.get("/get-next-quiz/{subject}")
async def get_next_quiz(subject: str, request: Request):

    # 🔐 Verify User
    auth_header = request.headers.get("Authorization")

    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid authorization header")

    token = auth_header.split(" ")[1]
    decoded = verify_token(token)
    user_id = decoded["uid"]

    # 🔍 Get user
    user = db.users.find_one({"_id": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 📊 Determine next quiz
    courseprogress = user["courseProgress"].get(subject, 0)
    current_progress = user["scores"].get(subject, 0)
    next_quiz_number = courseprogress + 1
    level = get_level(next_quiz_number)

    # 🔎 Check if quiz already exists
    existing_quiz = db.quizzes.find_one({
        "subject": subject,
        "quizNumber": next_quiz_number
    })

    if existing_quiz:
        return {
            "quizNumber": next_quiz_number,
            "level": level,
            "questions": existing_quiz["questions"]
        }

    # 🧠 Generate new quiz
    questions = generate_questions(subject, level)

    # 💾 Save quiz (generated once only)
    db.quizzes.insert_one({
        "subject": subject,
        "quizNumber": next_quiz_number,
        "level": level,
        "questions": questions
    })

    return {
        "quizNumber": next_quiz_number,
        "level": level,
        "questions": questions
    }

# -----------------------
# Route: Complete Quiz
# -----------------------
@app.post("/complete-quiz/{subject}")
async def complete_quiz(subject: str, request: Request, body: dict = Body(...)):

    auth_header = request.headers.get("Authorization")
    token = auth_header.split(" ")[1]
    decoded = verify_token(token)
    user_id = decoded["uid"]

    score = body.get("score", 0)

    # 1️⃣ Increment Progress
    db.users.update_one(
        {"_id": user_id},
        {"$inc": {f"courseProgress.{subject}": 1}}
    )

    # 2️⃣ Update Best Score (Overwrite)
    db.users.update_one(
        {"_id": user_id},
        {"$set": {f"scores.{subject}": score}}
    )

    # 3️⃣ Save History
    db.results.insert_one({
        "userId": user_id,
        "subject": subject,
        "score": score
    })

    return {
        "message": "Quiz completed",
        "score": score
    }