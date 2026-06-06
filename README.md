# 🛡️ Project Aegis: AI-Augmented SOC Hub

A complete, decoupled Security Orchestration, Automation, and Response (SOAR) platform designed to detect identity-based anomalies, triage threats using Generative AI, and execute automated containment actions.

## 🚀 The Architecture
* **Ingestion Layer:** Python-based threat simulator pumping enterprise IAM logs.
* **Intelligence Pipeline:** FastAPI backend evaluating a sliding-window data stream to detect MITRE ATT&CK vectors (e.g., Impossible Travel, Credential Compromise).
* **AI Triage:** Integration with Google Gemini (GenAI) to instantly analyze blast radius and generate contextual incident reports.
* **Analyst Dashboard:** A responsive React/Tailwind frontend for real-time telemetry monitoring and single-click endpoint isolation.

## 🛠️ Tech Stack
* **Backend:** Python, FastAPI, Pydantic, Uvicorn
* **Frontend:** React, Vite, Tailwind CSS, Lucide Icons
* **AI Integration:** Google Gemini SDK

## ⚙️ How It Works
1. The backend ingests streaming user authentication data.
2. It detects a geographic anomaly (e.g., a user logging in from India, then accessing restricted APIs from Tokyo minutes later).
3. The system intercepts the payload, triggers the LLM for behavioral analysis, and pushes a critical alert to the SOC dashboard.
4. The SOC analyst reviews the automated runbook and clicks "Isolate Host," dynamically blocking the compromised user in the data stream.