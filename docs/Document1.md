

# AAROGYAM

## GROQ-Powered Clinical Intelligence & Shift Handover Platform

**Document Version:** 1.0
**Author:** Tanvi Sharma
**System Type:** AI-Powered Clinical Operations Platform
**Architecture Style:** Event-Driven Distributed System

---

# 1. Product Requirements Document (PRD)

## 1.1 Problem Statement

Hospitals rely on **shift handover reports** to transfer patient care responsibilities between nursing staff.

Currently:

* Nurses manually read Electronic Health Records (EHR)
* Summarize patient conditions
* Write handover notes
* Identify risk changes

This process is:

* Time-consuming
* Error-prone
* Inconsistent
* Reduces patient care time

In busy ICUs, nurses spend **20–40 minutes per shift writing reports**.

### Impact

* Delayed care decisions
* Missed clinical changes
* Communication gaps between shifts

---

## 1.2 Market Context

Healthcare globally is moving toward **Clinical Decision Support Systems (CDSS)**.

Major platforms:

| System        | Company |
| ------------- | ------- |
| Epic Systems  | Epic    |
| Cerner        | Oracle  |
| Watson Health | IBM     |

However these systems:

* Focus on **data storage**
* Provide **limited AI automation**
* Require **expensive enterprise deployments**

A lightweight **AI clinical intelligence layer** could significantly improve workflows.

---

## 1.3 Why This Problem Matters

Hospitals generate massive patient data including:

* Vitals
* Lab results
* Clinical notes
* Medications
* Imaging reports

But clinicians struggle to **extract insights quickly**.

AI can:

* Summarize patient context
* Detect risk signals
* Improve communication
* Reduce administrative work

---

## 1.4 Target Users

Primary users:

* Nurses
* ICU staff
* Clinical coordinators

Secondary users:

* Physicians
* Hospital administrators

---

## 1.5 User Personas

### ICU Nurse

Needs:

* Quick shift reports
* Alerts on patient deterioration

Pain points:

* Manual documentation
* Missed data changes

---

### Clinical Supervisor

Needs:

* Patient risk monitoring
* Compliance documentation

---

### Physician

Needs:

* Quick patient overview
* Clinical event timeline

---

## 1.6 User Stories

### Shift Handover

As a nurse
I want AI to generate shift reports
So that I spend less time writing documentation.

---

### Risk Detection

As a clinician
I want alerts when patient vitals change significantly
So I can act quickly.

---

### Multilingual Staff

As a nurse
I want reports translated
So that international staff understand patient status.

---

## 1.7 Functional Requirements

### Core

1. Generate shift handover reports
2. Extract patient context from EHR
3. Detect risk signals
4. Create patient event timeline
5. Generate alerts
6. Multilingual translation
7. Chat-based AI assistant

---

### AI Features

* Clinical summarization
* Risk scoring
* PHI redaction
* Knowledge retrieval

---

## 1.8 Non-Functional Requirements

| Category    | Requirement                         |
| ----------- | ----------------------------------- |
| Scalability | Support millions of patient records |
| Latency     | AI response < 5 seconds             |
| Security    | PHI protection                      |
| Reliability | 99.9% uptime                        |
| Compliance  | HIPAA-like privacy                  |

---

## 1.9 Success Metrics

| Metric                             | Target   |
| ---------------------------------- | -------- |
| Report generation time             | < 10 sec |
| Nurse documentation time reduction | 50%      |
| Alert accuracy                     | > 85%    |
| AI hallucination rate              | < 2%     |

---

## 1.10 Edge Cases

* Missing patient vitals
* Duplicate patient records
* Invalid EHR formats
* AI inference failures
* Network outages

---

# 2. System Architecture Design

## High Level Architecture

```
React Native Mobile App
        │
   API Gateway
        │
   Supabase Backend
        │
Event Processing Layer
        │
 AI Agent Pipeline
        │
     Groq API
```

---

## Component Breakdown

| Component       | Responsibility          |
| --------------- | ----------------------- |
| Mobile App      | Nurse interface         |
| API Gateway     | Routing, authentication |
| Supabase        | Database and backend    |
| Event Processor | Data ingestion          |
| AI Agents       | Clinical analysis       |
| Groq API        | LLM inference           |

---

## Client Server Architecture

```
Mobile Client
   │
HTTPS API
   │
Backend Services
   │
Database + AI Layer
```

---

## Data Flow

### Shift Report Generation

```
Nurse request
   │
API Gateway
   │
Supabase fetch patient data
   │
AI Agent Pipeline
   │
Groq LLM
   │
Structured report
```

---

# 3. Tech Stack Justification

## Frontend

### React Native

Why:

* Cross platform
* Mobile friendly
* Large ecosystem
* Fast development

---

## Backend

### Supabase

Why:

* Open source Firebase alternative
* PostgreSQL
* Built-in auth
* Row Level Security
* Realtime APIs

Cost efficient.

---

## AI Inference

### Groq API

Why:

* Fast inference
* Open models
* Lower cost than OpenAI
* Production grade performance

---

# 4. Detailed System Design

## Backend Architecture

```
API Layer
 │
Service Layer
 │
Data Layer
 │
Supabase PostgreSQL
```

---

## Database Schema Overview

```
patients
users
shift_reports
clinical_events
alerts
audit_logs
```

---

## Authentication Flow

```
User login
  │
Supabase Auth
  │
JWT token
  │
API request authorization
```

---

## Authorization

Role based:

| Role   | Permissions       |
| ------ | ----------------- |
| Nurse  | Read patient data |
| Doctor | Read + update     |
| Admin  | Full access       |

---

# 5. Agentic AI Architecture

Agents:

1. Data Ingestion Agent
2. Context Extraction Agent
3. Clinical Summarization Agent
4. Risk Detection Agent
5. PHI Redaction Agent
6. Report Generation Agent

---

## Agent Workflow

```
EHR Data
   │
Data Agent
   │
Context Agent
   │
Risk Agent
   │
Summarization Agent
   │
PHI Redaction
   │
Final Report
```

---

# 6. Healthcare Data Processing

## EHR Ingestion

Supported data:

* vitals
* medications
* lab reports
* doctor notes

---

## Metadata Extraction

AI extracts:

* abnormal vitals
* medication changes
* risk indicators

---

## Structured Report Example

```
Patient: ICU-04

Vitals Change:
BP dropped from 120/80 → 95/60

Medication:
Heparin

Risk:
Possible sepsis

Monitoring:
Check BP every 15 minutes
```

---

# 7. HIPAA-Style Privacy Architecture

## PHI Redaction

Sensitive data removed before AI processing.

Example

```
Patient John Doe

→ Patient [REDACTED]
```

---

## Encryption

* AES-256 storage encryption
* TLS communication

---

## Audit Logging

Track:

* user access
* report generation
* data modifications

---

# 8. AI Pipeline Design

## Prompt Architecture

Example prompt:

```
You are a clinical AI assistant.

Input:
Patient vitals + medication history

Task:
Generate shift report.
Highlight risks.
```

---

## RAG Architecture

```
User Query
  │
Vector Search
  │
Medical Knowledge
  │
LLM Response
```

---

## Hallucination Reduction

Methods:

* structured prompts
* rule validation
* knowledge retrieval

---

# 9. Workflow Diagrams

## User Workflow

```
Login
 │
Select patient
 │
Generate report
 │
Review
 │
Share with next shift
```

---

## AI Processing

```
Patient Data
 │
AI Agents
 │
Risk detection
 │
Report generation
```

---

## Emergency Alert

```
Vitals anomaly
 │
Rule engine
 │
AI validation
 │
Send alert
```

---

# 10. Database Design

### patients

| field | type |
| ----- | ---- |
| id    | UUID |
| name  | text |
| dob   | date |
| room  | text |

---

### shift_reports

| field       | type      |
| ----------- | --------- |
| id          | UUID      |
| patient_id  | UUID      |
| report_text | text      |
| created_at  | timestamp |

---

### alerts

| field      | type |
| ---------- | ---- |
| id         | UUID |
| patient_id | UUID |
| alert_type | text |
| severity   | int  |

---

### audit_logs

| field     | type      |
| --------- | --------- |
| id        | UUID      |
| user_id   | UUID      |
| action    | text      |
| timestamp | timestamp |

---

# 11. API Design

## Auth API

### Login

```
POST /auth/login
```

Request

```
{
 email,
 password
}
```

Response

```
{
 token,
 user_id
}
```

---

## Generate Report

```
POST /reports/generate
```

Response

```
{
 patient_id,
 summary,
 risk_score
}
```

---

# 12. Frontend Architecture

```
src
 ├─ screens
 ├─ components
 ├─ services
 ├─ hooks
 ├─ store
```

State management:

* Redux or Zustand

Offline support:

* Local storage caching

---

# 13. Scalability Strategy

### 10k Users

* Single DB
* Supabase scaling

---

### 100k Users

Add:

* caching layer
* async processing

---

### 1M Users

Add:

* microservices
* database sharding
* message queues

---

# 14. Reliability Engineering

Techniques:

* retries
* circuit breakers
* graceful degradation

Monitoring tools:

* Prometheus
* Grafana

---

# 15. Testing Strategy

| Test        | Purpose               |
| ----------- | --------------------- |
| Unit        | Validate modules      |
| Integration | Service communication |
| Load        | System scaling        |
| Security    | Penetration testing   |

---

# 16. Deployment Architecture

CI/CD pipeline:

```
GitHub
 │
CI pipeline
 │
Build + test
 │
Deploy
```

---

# 17. Observability

Metrics:

* API latency
* error rate
* AI response time

Logs:

* structured logs

Tracing:

* request tracking

---

# 18. Security Design

Security controls:

* JWT authentication
* rate limiting
* API validation
* encryption

---

# 19. Cost Optimization Strategy

Free tier stack:

| Component | Service  |
| --------- | -------- |
| Backend   | Supabase |
| AI        | Groq     |
| Hosting   | Vercel   |

Cost ≈ near zero.

---

# 20. Future Enhancements

* AI patient digital twin
* ICU monitoring
* predictive analytics
* hospital integrations

---

# 21. Portfolio Presentation

Resume version:

**Aarogyam — AI Clinical Intelligence Platform**

* Designed AI-powered healthcare platform automating clinical shift handovers
* Built multi-agent AI pipeline for patient risk detection and summarization
* Implemented event-driven clinical monitoring architecture
* Developed secure PHI-aware system using Supabase and Groq inference

---

# System Design Concepts Demonstrated

This project demonstrates:

* distributed systems
* event driven architecture
* RAG systems
* AI pipelines
* healthcare privacy

Exactly the kind of **system thinking FAANG interviewers look for**.
