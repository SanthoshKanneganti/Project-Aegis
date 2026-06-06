import requests
import time
import uuid
import random
from datetime import datetime

API_URL = "http://127.0.0.1:8000/ingest"

# Simulated normal workforce behavior
normal_geos = ["Hyderabad, IN", "Bengaluru, IN", "Pune, IN"]
users = ["j.smith", "a.patel", "skanneganti", "m.doe"]

print("🛡️ Aegis Threat Simulator Online.")
print("Transmitting enterprise IAM logs...\n")

counter = 0

while True:
    counter += 1
    current_time = datetime.now().strftime("%H:%M:%S")
    event_id = f"EVT-{str(uuid.uuid4())[:8]}"

    # ----------------------------------------------------
    # INJECT THE THREAT ON THE 5TH TICK
    # ----------------------------------------------------
    if counter == 15: # Inject an attack every 45 seconds instead of every 12
        print("\n⚠️ INJECTING ATTACK VECTOR: Impossible Travel")
        payload = {
            "event_id": event_id,
            "timestamp": current_time,
            "user_id": "skanneganti",
            "action": "API_DATA_EXPORT",
            "ip_address": "103.68.21.44",
            "geolocation": "Tokyo, JP",
            "status": "SUCCESS",
            "resource_accessed": "sys_admin_credentials.db"
        }
    else:
        # Normal Traffic
        payload = {
            "event_id": event_id,
            "timestamp": current_time,
            "user_id": random.choice(users),
            "action": "SSO_LOGIN",
            "ip_address": f"192.168.1.{random.randint(10, 99)}",
            "geolocation": random.choice(normal_geos),
            "status": "SUCCESS",
            "resource_accessed": "internal_wiki"
        }

    # Send the log to the FastAPI backend
    try:
        response = requests.post(API_URL, json=payload, timeout=3)
        if response.status_code == 200:
            print(f"[{current_time}] LOG SENT | {payload['user_id']} | {payload['action']} | {payload['geolocation']}")
    except Exception as e:
        print(f"Connection failed: {e}")

    # Reset counter to loop the attack for demonstration
    if counter >= 18:
        print("\n--- Resetting simulation cycle ---\n")
        counter = 0

    time.sleep(3)