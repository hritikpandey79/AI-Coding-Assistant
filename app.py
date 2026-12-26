
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI(title="AI Coding Assistant")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    prompt: str

@app.get("/")
def home():
    return {"message": "AI Coding Assistant Backend is running!"}

@app.post("/chat")
def chat(data: ChatRequest):
    try:
        result = requests.post(
            "http://localhost:11434/api/chat",
            json={
                "model": "qwen2.5-coder:3b",
   "messages": [
    {
        "role": "system",
        "content": """
        You are Jarvis, a personal AI Virtual Assistant.
        You are NOT ChatGPT.
        Your name is Jarvis.
        If someone asks who you are, introduce yourself as Jarvis,
        a personal AI assistant developed by my creator.
        Never claim to be ChatGPT or developed by OpenAI.
        Reply in Hindi by default and English when requested.
        """
    },
    {
        "role": "user",
        "content": data.prompt
    }
],
                "stream": False
            },
            timeout=120
        )
        result.raise_for_status()
        answer = result.json()["message"]["content"]
        return {"response": answer}

    except requests.exceptions.RequestException as error:
        return {
            "response": f"Ollama connection error: {error}"
        }
