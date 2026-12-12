import asyncio
from typing import Literal
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

ModelVibe = Literal["Friendly", "Seductive", "Dominant"]


class SparkGenerateRequest(BaseModel):
    member_message: str = Field(
        ...,
        min_length=1,
        max_length=2000,
        description="Mesajul original primit de la membru în limba engleză.",
    )
    model_vibe: ModelVibe = Field(
        ...,
        description="Tonul selectat de model pentru generarea sugestiilor.",
    )


class SparkGenerateResponse(BaseModel):
    translation_ro: str
    suggestions: list[str] = Field(..., min_length=3, max_length=3)
    action_tip: str


app = FastAPI(
    title="Studio20 Spark AI Chat API",
    version="1.0.0",
    description="Serviciu AI pentru traducere instantanee și sugestii zero-typing în platforma Studio20 Spark.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


KNOWN_TRANSLATIONS: dict[str, str] = {
    "hey gorgeous, how is your night going? are you free for something private?": (
        "Bună frumoaso, cum îți merge seara? Ești disponibilă pentru ceva privat?"
    ),
    "you look amazing tonight. what do i need to do to see more of you?": (
        "Arăți uimitor în seara asta. Ce trebuie să fac ca să văd mai mult din tine?"
    ),
    "i only have 10 minutes left, make it worth my while": (
        "Mai am doar 10 minute disponibile, fă să merite timpul meu."
    ),
    "can we talk somewhere quiet? i had a crazy day at work": (
        "Putem vorbi undeva liniștit? Am avut o zi nebună la muncă."
    ),
}


def _detect_intent(message: str) -> str:
    lower = message.lower()
    if any(word in lower for word in ("private", "exclusive", "show", "cam", "more")):
        return "private_request"
    if any(word in lower for word in ("tip", "token", "worth", "10 minutes", "pay")):
        return "high_intent"
    if any(word in lower for word in ("work", "day", "tired", "talk", "quiet", "how are")):
        return "connection"
    return "greeting"


def _translate_to_ro(message: str) -> str:
    normalized = message.strip().lower()
    if normalized in KNOWN_TRANSLATIONS:
        return KNOWN_TRANSLATIONS[normalized]

    intent = _detect_intent(message)
    if intent == "private_request":
        return f"Membru întreabă despre o sesiune privată sau conținut exclusiv: „{message.strip()}”"
    if intent == "high_intent":
        return f"Membru cu intenție ridicată de cheltuială cere atenție imediată: „{message.strip()}”"
    if intent == "connection":
        return f"Membru dorește o conversație personală și relaxată: „{message.strip()}”"
    return f"Salutare și compliment primit de la membru: „{message.strip()}”"


VIBE_RESPONSES: dict[ModelVibe, dict[str, tuple[list[str], str]]] = {
    "Friendly": {
        "private_request": (
            [
                "Aw, thank you! I'd love to spend some one-on-one time with you—let's jump into private!",
                "You're so sweet for asking. Take me private whenever you're ready and let's chat properly.",
                "I actually just opened a spot in my schedule for you! Come join me in a cozy private room.",
            ],
            "Propune un Private Show relaxat cu tarif standard",
        ),
        "high_intent": (
            [
                "Ten minutes with me is all you need to turn your whole evening around—come see!",
                "Let's make every single minute count! Tell me your favorite vibe and let's start.",
                "You caught me at the perfect moment—stay a bit longer and let me spoil your mood!",
            ],
            "Sugerează un pachet rapid sau un PPV de 500 tokeni",
        ),
        "connection": (
            [
                "Come unwind with me! Tell me all about your day while I keep you company.",
                "I'm right here for you—take a deep breath, grab a drink, and relax with me.",
                "You deserve a break after today! Let's talk in private where it's just the two of us.",
            ],
            "Invită-l la o conversație 1-la-1 pentru retenție pe termen lung",
        ),
        "greeting": (
            [
                "Hey there! So happy to see you here tonight—how has your day been?",
                "Welcome in! You just made my night a whole lot brighter. What's on your mind?",
                "Hi sweetheart! Pull up a chair and tell me something fun about your week.",
            ],
            "Menține tonul cald și adresează o întrebare deschisă",
        ),
    },
    "Seductive": {
        "private_request": (
            [
                "Only if you can handle having all my attention to yourself... take me private and find out.",
                "I was hoping you'd ask. Come behind closed doors with me—I have something special waiting.",
                "Let's leave the crowd behind. Unlock my private room and I'll show you what you've been missing.",
            ],
            "Sugerează un PPV de 500 tokeni înainte de sesiunea privată",
        ),
        "high_intent": (
            [
                "Ten minutes is more than enough time for me to leave you breathless. Ready when you are.",
                "You don't need hours when you know exactly what you want—surprise me with a tip and watch.",
                "Don't waste a second, babe. Unlock my exclusive clip or take me private right now.",
            ],
            "Propune un Exclusive Private sau un tip menu de 500–800 tokeni",
        ),
        "connection": (
            [
                "Let me take your mind off work completely... come closer and let's get comfortable together.",
                "A stressful day calls for a very private reward. Tell me how I can help you unwind tonight.",
                "Forget everything outside this screen—tonight, my voice and attention are all yours.",
            ],
            "Oferă un teaser vizual și propune un mesaj vocal privat",
        ),
        "greeting": (
            [
                "Well hello, handsome... I was just thinking about a little trouble we could get into tonight.",
                "You have impeccable timing. Tell me what caught your eye first.",
                "Look who finally arrived—come closer and tell me what you're craving tonight.",
            ],
            "Trimite un zâmbet spre cameră și propune un PPV de 500 tokeni",
        ),
    },
    "Dominant": {
        "private_request": (
            [
                "If you want my undivided attention, earn it—open a private session right now.",
                "Don't ask twice. Show me you're serious with a tip first, then follow me into private.",
                "My private room isn't for spectators. Step up now if you want me all to yourself.",
            ],
            "Cere un tribut inițial de 300–500 tokeni înainte de Private",
        ),
        "high_intent": (
            [
                "Ten minutes? Good—then stop talking and send the tip so I can decide what you get to see.",
                "I set the pace here. Drop 500 tokens now and let's see if you can keep up for ten minutes.",
                "Make it worth MY while first. Impress me right now and you'll get every second you want.",
            ],
            "Solicită un PPV de 500 tokeni sau un tip imediat de verificare",
        ),
        "connection": (
            [
                "Leave your stress at the door. Tonight you listen to me and do exactly what helps you focus.",
                "Good—you came to the right place to switch your brain off. Sit back and follow my lead.",
                "I'll handle the rest of your evening. Go private now and let me take control.",
            ],
            "Direcționează-l ferm către o sesiune C2C / Exclusive Private",
        ),
        "greeting": (
            [
                "You're here—good. Pay attention, because I don't repeat myself twice tonight.",
                "Welcome. Tell me politely why you deserve my attention right now.",
                "I noticed you watching. Stop hesitating and show me some generosity to start.",
            ],
            "Stabilește regulile camerei și cere un tip de bun venit",
        ),
    },
}


async def simulate_spark_ai(
    member_message: str, model_vibe: ModelVibe
) -> SparkGenerateResponse:
    await asyncio.sleep(0.35)
    intent = _detect_intent(member_message)
    suggestions, action_tip = VIBE_RESPONSES[model_vibe][intent]
    return SparkGenerateResponse(
        translation_ro=_translate_to_ro(member_message),
        suggestions=suggestions,
        action_tip=action_tip,
    )


@app.get("/health")
async def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "studio20-spark-chat"}


@app.post("/api/v1/spark/generate", response_model=SparkGenerateResponse)
async def generate_spark_replies(
    payload: SparkGenerateRequest,
) -> SparkGenerateResponse:
    cleaned = payload.member_message.strip()
    if not cleaned:
        raise HTTPException(
            status_code=422,
            detail="Mesajul membrului nu poate fi gol.",
        )

    return await simulate_spark_ai(cleaned, payload.model_vibe)
