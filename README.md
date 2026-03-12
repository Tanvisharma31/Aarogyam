# Aarogyam 🏥
### GROQ-Powered Clinical Intelligence & Shift Handover Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)](https://supabase.com/)
[![Groq](https://img.shields.io/badge/AI-Groq-orange?style=flat)](https://groq.com/)

---

## 🌟 Overview
**Aarogyam** is an AI-powered clinical operations platform designed to revolutionize hospital workflows, specifically focusing on **shift handover reports** and **real-time clinical intelligence**. 

In busy ICU environments, clinicians spend significant time on manual documentation. Aarogyam reduces this burden by automating report generation, detecting patient risks using high-speed LLM inference (Groq), and ensuring data privacy through automated PHI redaction.

---

## ✨ Key Features
- 📋 **Automated Shift Handover:** AI-generated summaries from Electronic Health Records (EHR).
- ⚠️ **Risk Detection Agent:** Real-time monitoring of patient vitals and clinical signals.
- 🔒 **PHI Redaction:** Automated removal of Personal Health Information before AI processing to ensure HIPAA-styled privacy.
- 🗣️ **Multilingual Support:** Instant translation of reports for diverse healthcare teams.
- 💬 **AI Clinical Assistant:** Chat-based interface for clinicians to query patient context and medical knowledge.
- 📊 **Clinical Event Timeline:** Structured visualization of patient progress.

---

## 🛠️ Tech Stack
| Layer | Tech |
|---|---|
| **Frontend** | React Native (Expo) |
| **Backend** | Supabase (PostgreSQL, Auth, Edge Functions) |
| **AI Inference** | Groq API (Llama-3 models) |
| **State Management** | Zustand |
| **Documentation** | Markdown |

---

## 📂 Project Structure
```text
Aarogyam/
├── backend/          # Supabase schema, functions, and AI agents
├── mobile/           # React Native / Expo application
├── docs/             # Project documentation and architectural diagrams
└── README.md         # Main project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Expo CLI
- Supabase CLI

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/[username]/Aarogyam.git
   cd Aarogyam
   ```

2. **Mobile Setup:**
   ```bash
   cd mobile
   npm install
   npx expo start
   ```

3. **Backend Setup:**
   - Configure your Supabase project.
   - Run the schema: `psql -f backend/supabase_schema.sql`
   - Deploy edge functions: `supabase functions deploy`

---

## 🏗️ Architecture
Aarogyam uses an **Event-Driven Distributed System** architecture. Data flows from the mobile client to Supabase, triggering AI agent pipelines for analysis:

```mermaid
graph TD
    A[Mobile App] -->|HTTPS| B(Supabase API Gateway)
    B --> C{Event Processor}
    C -->|Trigger| D[AI Agent Pipeline]
    D --> E[PHI Redaction Agent]
    E --> F[Clinical Intelligence Agent]
    F --> G[Groq LLM Inference]
    G --> H[Structured Clinical Report]
    H -->|Sync| A
```

---

## 🛡️ Security & Privacy
- **Encryption:** AES-256 for data at rest, TLS for transit.
- **Redaction:** No raw PHI is sent to external LLM APIs.
- **Audit Trails:** Comprehensive logging of all clinical data access.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author
**Tanvi Sharma** - *AI Clinical Platform Visionary*

---
*Created with ❤️ for better healthcare operations.*
