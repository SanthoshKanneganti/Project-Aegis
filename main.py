from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware # Add this line
from pydantic import BaseModel
from typing import List, Optional
import os
from google import genai
from datetime import datetime

app = FastAPI(title="Aegis IAM Monitor")

# Add this entire block right here
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, this would be your exact frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Gemini Client
try:
    client = genai.Client()
except Exception as e:
    print(f"Failed to initialize Gemini: {e}")
    client = None


# Define the Enterprise Security Log Contract
class IdentityEvent(BaseModel):
    event_id: str
    timestamp: str
    user_id: str
    action: str
    ip_address: str
    geolocation: str
    status: str
    resource_accessed: Optional[str] = None


class SecurityAlert(BaseModel):
    alert_id: str
    timestamp: str
    threat_vector: str
    user_id: str
    ai_context: str


# In-Memory Databases
event_logs: List[IdentityEvent] = []
active_alerts: List[SecurityAlert] = []


def generate_ai_triage(user_id: str, geo1: str, geo2: str, resource: str) -> str:
    """Triggers Gemini to write an automated SOC investigation report."""
    if not client:
        return "AI Module Offline. Manual intervention required."

    prompt = f"""
    Act as a Senior Threat Hunter. 
    We detected an Impossible Travel anomaly for user '{user_id}'. 
    They authenticated from {geo1} and then accessed '{resource}' from {geo2} within 10 minutes.

    Provide a concise, 3-step technical runbook to isolate this user and secure the environment.
    Format using strict, clean markdown. Do not use pleasantries.
    """

    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt
        )
        return response.text
    except Exception as e:
        return f"AI Triage Failed: {str(e)}"


@app.post("/ingest")
async def ingest_log(event: IdentityEvent):
    """Ingests streaming identity logs and evaluates threat logic."""
    event_logs.append(event)

    # Keep only the last 50 events in memory to prevent bloat
    if len(event_logs) > 50:
        event_logs.pop(0)

    # Threat Logic: Impossible Travel Detection
    user_history = [log for log in event_logs if log.user_id == event.user_id]

    if len(user_history) >= 2:
        latest = user_history[-1]
        previous = user_history[-2]

        # If the user logs in from two different countries successfully
        if latest.geolocation != previous.geolocation and latest.status == "SUCCESS":
            print(f"🚨 ANOMALY DETECTED: {latest.user_id} - Impossible Travel")

            # Trigger AI Triage
            ai_report = generate_ai_triage(
                user_id=latest.user_id,
                geo1=previous.geolocation,
                geo2=latest.geolocation,
                resource=latest.resource_accessed or "Unknown Endpoint"
            )

            # Create Alert
            alert = SecurityAlert(
                alert_id=f"INC-{datetime.now().strftime('%H%M%S')}",
                timestamp=datetime.now().strftime("%H:%M:%S"),
                threat_vector="Impossible Travel / Credential Compromise",
                user_id=latest.user_id,
                ai_context=ai_report
            )
            active_alerts.append(alert)

    return {"status": "Log Ingested", "event_id": event.event_id}


@app.get("/logs", response_model=List[IdentityEvent])
async def get_logs():
    return event_logs


@app.get("/alerts", response_model=List[SecurityAlert])
async def get_alerts():
    return active_alerts