# CyberSentinel AI FastAPI Backend
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import httpx
import json
import base64
from typing import Optional, List
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="CyberSentinel AI API", version="1.0.0")

# Enable CORS for frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
PORT = int(os.getenv("PORT", 5001))

# Helper to fetch response from Gemini API
async def call_gemini(contents: list, system_instruction: Optional[str] = None) -> dict:
    if not GEMINI_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="GEMINI_API_KEY is not configured on the backend server."
        )

    # Use gemini-2.5-flash for stable multimodal capabilities
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
    
    payload = {
        "contents": contents,
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.2
        }
    }

    if system_instruction:
        payload["systemInstruction"] = {
            "parts": [{"text": system_instruction}]
        }

    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.post(url, json=payload, headers={"Content-Type": "application/json"})
            if response.status_code != 200:
                print(f"Gemini API returned status {response.status_code}: {response.text}")
                raise HTTPException(
                    status_code=status.HTTP_502_BAD_GATEWAY,
                    detail=f"Gemini API error: {response.text}"
                )
            
            data = response.json()
            text_result = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
            
            if not text_result:
                raise HTTPException(
                    status_code=status.HTTP_502_BAD_GATEWAY,
                    detail="Empty response received from Gemini AI model."
                )

            # Strip Markdown wrappers if any
            clean_text = text_result.strip()
            if clean_text.startswith("```json"):
                clean_text = clean_text[7:]
            if clean_text.endswith("```"):
                clean_text = clean_text[:-3]
            
            return json.loads(clean_text.strip())
            
        except httpx.RequestError as exc:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=f"Failed to communicate with AI endpoint: {str(exc)}"
            )
        except json.JSONDecodeError as exc:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail=f"AI model did not return valid JSON format: {str(exc)}"
            )

# Pydantic Schemas
class AnalyzeRequest(BaseModel):
    text: Optional[str] = None
    image: Optional[str] = None  # Base64 string
    mimeType: Optional[str] = "image/png"
    url: Optional[str] = None
    language: Optional[str] = "English"

class URLRequest(BaseModel):
    url: str
    language: Optional[str] = "English"

class QRRequest(BaseModel):
    image: str  # Base64 string
    mimeType: Optional[str] = "image/png"
    language: Optional[str] = "English"

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    language: Optional[str] = "English"

# Endpoints

# 1. AI Threat Analyzer (Main Endpoint)
@app.post("/api/analyze")
async def analyze_threat(req: AnalyzeRequest):
    language = req.language or "English"
    system_instruction = f"""You are CyberSentinel AI, an expert cybersecurity defense system.
Your job is to analyze the provided content (which could be text, a URL, a PDF, or a screenshot of an email, chat, flyer, or website).
You must analyze this content for scams, phishing, fake job offers, malicious link redirects, financial fraud requests, or identity harvesting details.

You must respond with a JSON object in this format:
{{
  "riskScore": number (0 to 100 representing threat severity),
  "threatLevel": "Safe" | "Suspicious" | "Dangerous",
  "threatCategory": string (e.g. "Advance Fee Scam", "Credential Phishing", "Malicious QR Redirection", "Genuine Contact"),
  "confidenceScore": number (0 to 100 representing AI confidence),
  "explanation": string (A simple, non-technical explanation explaining what the threat is and why it was flagged),
  "highlightedContent": string (the exact sentence or fragment from the input text/image that is suspicious, or "None"),
  "reasons": string[] (List of key red flags found),
  "recommendations": string[] (List of recommended recovery or defensive actions),
  "tips": string[] (List of cybersecurity best-practice educational tips)
}}

All text fields (threatLevel, threatCategory, explanation, highlightedContent, reasons, recommendations, tips) MUST be returned in the requested language: {language}.
Keep JSON keys strictly in English and write valid JSON."""

    contents = []
    
    # Check if image data is present
    if req.image:
        # Strip data URL prefix if present
        base64_data = req.image
        if "," in base64_data:
            base64_data = base64_data.split(",")[1]
            
        contents.append({
            "parts": [
                {
                    "inlineData": {
                        "mimeType": req.mimeType or "image/png",
                        "data": base64_data
                    }
                },
                {
                    "text": "Analyze this screenshot/image. Extract and inspect any text, QR codes, links, or contact addresses. Identify threats."
                }
            ]
        })
    elif req.url:
        contents.append({
            "parts": [{
                "text": f"Inspect and analyze this website URL for security risks: {req.url}"
            }]
        })
    elif req.text:
        contents.append({
            "parts": [{
                "text": f"Inspect and analyze this text/document content: {req.text}"
            }]
        })
    else:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No content (text, image, or url) provided for analysis.")

    return await call_gemini(contents, system_instruction)

# 2. URL Analyzer Endpoint
@app.post("/api/url")
async def analyze_url(req: URLRequest):
    language = req.language or "English"
    system_instruction = f"""You are CyberSentinel URL Security Engine.
Inspect the provided URL. Look for:
- Fake Domains / Spoofing popular brands (typosquatting)
- Unsecured HTTP connection structures
- Phishing TLDs (.xyz, .top, .work)
- Malicious redirect patterns

Respond with a JSON object in this format:
{{
  "status": "Safe" | "Caution" | "Dangerous",
  "reason": string (Explanation of findings in {language}),
  "recommendation": string (Recommended action in {language})
}}

Respond in valid JSON only."""

    contents = [{
        "parts": [{
            "text": f"URL to analyze: {req.url}"
        }]
    }]
    
    return await call_gemini(contents, system_instruction)

# 3. QR Code Scanner Endpoint
@app.post("/api/qr")
async def analyze_qr(req: QRRequest):
    language = req.language or "English"
    system_instruction = f"""You are CyberSentinel QR Decoder.
Scan the uploaded QR code image. You must:
1. Locate and decode the URL or text hidden in the QR code.
2. Analyze the decoded link or content for safety.

Respond with a JSON object in this format:
{{
  "decodedUrl": string (the exact decoded URL or text found, or "No URL found"),
  "riskScore": number (0 to 100),
  "recommendation": string (Clear guidelines in {language} on what to do next)
}}

Respond in valid JSON only."""

    base64_data = req.image
    if "," in base64_data:
        base64_data = base64_data.split(",")[1]

    contents = [{
        "parts": [
            {
                "inlineData": {
                    "mimeType": req.mimeType or "image/png",
                    "data": base64_data
                }
            },
            {
                "text": "Decode this QR code image, extract its URL or text, and analyze its threat profile."
            }
        ]
    }]

    return await call_gemini(contents, system_instruction)

# 4. AI Cyber Assistant (Educational Chatbot)
@app.post("/api/chat")
async def chat_assistant(req: ChatRequest):
    language = req.language or "English"
    system_instruction = f"""You are CyberSentinel Assistant, an AI expert in cybersecurity education, online safety, and scam prevention.
Explain security concepts (phishing, social engineering, OTP scams, UPI fraud, link safety) in extremely simple, friendly, and non-technical language.
Focus strictly on educational advice and immediate recovery guides.
You MUST respond in the requested language: {language}."""

    # Format messages for Gemini API format
    contents = []
    for msg in req.messages:
        role = "model" if msg.role == "assistant" else "user"
        contents.append({
            "role": role,
            "parts": [{"text": msg.content}]
        })

    # Since Gemini model expects text response rather than JSON for normal chat,
    # we don't force JSON MIME type here. Let's make a custom request for normal text reply.
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
    payload = {
        "contents": contents,
        "systemInstruction": {
            "parts": [{"text": system_instruction}]
        },
        "generationConfig": {
            "temperature": 0.7
        }
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.post(url, json=payload, headers={"Content-Type": "application/json"})
            if response.status_code != 200:
                raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=f"Gemini API returned error: {response.text}")
            
            data = response.json()
            reply = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
            return {"reply": reply or "I'm having trouble thinking of a response. Please try again."}
        except Exception as exc:
            raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=f"Chat failed: {str(exc)}")

# Serve frontend build in production
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

dist_dir = os.path.join(os.path.dirname(__file__), "dist")
if os.path.exists(dist_dir):
    app.mount("/assets", StaticFiles(directory=os.path.join(dist_dir, "assets")), name="assets")
    
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        # Serve static assets or fallback to index.html for React SPA Router
        file_path = os.path.join(dist_dir, full_path)
        if full_path and os.path.exists(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(dist_dir, "index.html"))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=PORT, reload=True)
