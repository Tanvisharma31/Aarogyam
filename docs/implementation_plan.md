# Aarogyam AI Clinical Intelligence Platform Architecture

Aarogyam is a production-grade healthcare AI platform that automates shift handovers, analyzes patient data, detects clinical risks, and assists healthcare teams using a multi-agent AI architecture.

## User Review Required

> [!IMPORTANT]
> The AI Pipeline relies on the Groq API for LLM processing. We will need the `GROQ_API_KEY` configured in the backend environment. Please confirm if Groq access is ready and provide the key securely when we configure the backend.
> 
> Additionally, the mobile app is based on React Native. Please let me know if there are any specific UI design systems (e.g., NativeBase, Tamagui, Paper) you prefer, or if standard React Native components are sufficient. If no preference is given, I will proceed with creating a clean, modern, hospital-grade UI using standard/tailored components.

## Proposed Changes

### Database Schema (Supabase / PostgreSQL)

- **Supabase Schema**: We already have a foundational [supabase_schema.sql](file:///d:/Aarogyam/backend/supabase_schema.sql) providing `users`, `patients`, `clinical_events`, `shift_reports`, `alerts`, and `audit_logs` tables.
- **RLS & Security**: Implement the provided RLS policies to restrict access strictly based on user roles and authentication status.

---

### Backend Components & AI Agents (Supabase Edge Functions / Deno)

We will implement the backend logic using Supabase Edge Functions to host the multi-agent AI pipeline. This ensures scalable and serverless execution.

#### [NEW] `d:\Aarogyam\backend\supabase\functions\ai-orchestrator\index.ts`
- The core orchestrator pipeline coordinating different AI agents.

#### [NEW] `d:\Aarogyam\backend\supabase\functions\ai-orchestrator\agents\phiRedaction.ts`
- Agent responsible for identifying and masking Protected Health Information (PHI) before it reaches the external LLM.

#### [NEW] `d:\Aarogyam\backend\supabase\functions\ai-orchestrator\agents\riskDetection.ts`
- Agent utilizing Groq LLM to analyze patient clinical event timelines and flag deterioration risks.

#### [NEW] `d:\Aarogyam\backend\supabase\functions\ai-orchestrator\agents\shiftHandover.ts`
- Agent that translates recent clinical events and patient status into accurate, structured shift handover reports.

#### [NEW] `d:\Aarogyam\backend\supabase\functions\chat-assistant\index.ts`
- AI Nurse Assistant endpoint for healthcare professionals to query patient data.

---

### Mobile Application (React Native)

The React Native application will communicate directly with Supabase via the official Supabase JS client and our Edge Functions.

#### [MODIFY] [d:\Aarogyam\mobile\src\store\useAppStore.ts](file:///Aarogyam/mobile/src/store/useAppStore.ts)
- Add Zustand state management for Authentication, Patients, Clinical Events, Alerts, and Shift Reports.

#### [NEW] `d:\Aarogyam\mobile\src\services\supabaseClient.ts`
- Configuration and instances for connecting to the Supabase backend.

#### [NEW] `d:\Aarogyam\mobile\src\screens\DashboardScreen.tsx`
- The main view displaying admitted patients and high-priority clinical alerts.

#### [NEW] `d:\Aarogyam\mobile\src\screens\PatientDetailsScreen.tsx`
- Displays individual patient info, vitals, event timeline, and risk score.

#### [NEW] `d:\Aarogyam\mobile\src\screens\ShiftHandoverScreen.tsx`
- Interface to view, edit, and generate AI-driven shift handover reports.

#### [NEW] `d:\Aarogyam\mobile\src\screens\AiAssistantScreen.tsx`
- Chat interface for the Clinical AI Assistant.

## Verification Plan

### Automated Tests
- **PHI Redaction Tests**: We will write unit tests for the edge functions to verify that the `phiRedaction` agent correctly masks names, DOBs, MRNs, and room numbers from text before they are passed to Groq. These tests will be executed via Deno test suite.
  - Run command: `cd d:\Aarogyam\backend\supabase\functions\ai-orchestrator && deno test`

### Manual Verification
1. **Database Verification**: Ensure `supabase db push` correctly applies [supabase_schema.sql](file:///d:/Aarogyam/backend/supabase_schema.sql) to the local Supabase instance.
2. **Backend Verification**: We will trigger the AI pipeline endpoints using mock data and ensure the Groq API returns formatted summaries and properly handles redacted data.
3. **Mobile App E2E**: 
   - Start the mobile app with `npm start` in `d:\Aarogyam\mobile`.
   - Log in using a test Nurse account.
   - Navigate to the **Dashboard** and select a Patient.
   - Observe the **Event Timeline**.
   - Trigger a **Shift Handover** generation and verify the output.
   - Interact with the **AI Assistant** to ask a medical question about the patient records.
4. **Privacy Audit**: Check the Supabase `audit_logs` table manually via Supabase Studio to ensure that every AI generation request is properly logged and that raw LLM logs do not contain unredacted PHI.
