-- ==============================================================================
-- AAROGYAM SUPABASE DATABASE SCHEMA
-- Version: 1.1 (Error-Free Production Version)
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. USER ROLES
-- ==============================================================================

CREATE TYPE user_role AS ENUM ('Nurse','Doctor','Admin');

-- ==============================================================================
-- 2. USERS TABLE
-- ==============================================================================

CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'Nurse',
    department TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL
);

-- ==============================================================================
-- 3. PATIENTS TABLE
-- ==============================================================================

CREATE TABLE public.patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    dob DATE NOT NULL,
    gender TEXT,
    mrn TEXT UNIQUE NOT NULL,
    room_number TEXT,
    status TEXT DEFAULT 'Admitted',
    admission_date TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL
);

-- ==============================================================================
-- 4. CLINICAL EVENTS
-- ==============================================================================

CREATE TYPE event_type AS ENUM (
'Vital_Sign',
'Medication',
'Lab_Result',
'Doctor_Note',
'Nursing_Note',
'System_Alert'
);

CREATE TABLE public.clinical_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
    recorded_by UUID REFERENCES public.users(id),
    type event_type NOT NULL,
    event_time TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL,
    data JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL
);

CREATE INDEX idx_clinical_events_patient_time
ON public.clinical_events(patient_id, event_time DESC);

-- ==============================================================================
-- 5. SHIFT REPORTS
-- ==============================================================================

CREATE TABLE public.shift_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
    generated_by UUID REFERENCES public.users(id),
    shift_start TIMESTAMPTZ,
    shift_end TIMESTAMPTZ,
    report_text TEXT NOT NULL,
    structured_data JSONB,
    risk_score INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
    is_ai_generated BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL
);

CREATE INDEX idx_shift_reports_patient
ON public.shift_reports(patient_id);

-- ==============================================================================
-- 6. ALERTS
-- ==============================================================================

CREATE TYPE alert_severity AS ENUM (
'Low',
'Medium',
'High',
'Critical'
);

CREATE TABLE public.alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
    alert_type TEXT NOT NULL,
    severity alert_severity NOT NULL,
    message TEXT NOT NULL,
    is_resolved BOOLEAN DEFAULT FALSE,
    resolved_by UUID REFERENCES public.users(id),
    resolved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL
);

CREATE INDEX idx_alerts_active
ON public.alerts(patient_id)
WHERE is_resolved = FALSE;

-- ==============================================================================
-- 7. AUDIT LOGS
-- ==============================================================================

CREATE TABLE public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id),
    action TEXT NOT NULL,
    table_name TEXT,
    record_id UUID,
    ip_address TEXT,
    details JSONB,
    timestamp TIMESTAMPTZ DEFAULT timezone('utc', now()) NOT NULL
);

-- ==============================================================================
-- ENABLE ROW LEVEL SECURITY
-- ==============================================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinical_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shift_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- USERS POLICIES
-- ==============================================================================

CREATE POLICY users_select_own
ON public.users
FOR SELECT
USING (auth.uid() = id);

-- ==============================================================================
-- PATIENT POLICIES
-- ==============================================================================

CREATE POLICY patients_select_authenticated
ON public.patients
FOR SELECT
USING (auth.role() = 'authenticated');

-- ==============================================================================
-- CLINICAL EVENTS POLICIES
-- ==============================================================================

CREATE POLICY clinical_events_select
ON public.clinical_events
FOR SELECT
USING (auth.role() = 'authenticated');

CREATE POLICY clinical_events_insert
ON public.clinical_events
FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- ==============================================================================
-- SHIFT REPORT POLICIES
-- ==============================================================================

CREATE POLICY reports_select
ON public.shift_reports
FOR SELECT
USING (auth.role() = 'authenticated');

CREATE POLICY reports_insert
ON public.shift_reports
FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- ==============================================================================
-- ALERT POLICIES
-- ==============================================================================

CREATE POLICY alerts_select
ON public.alerts
FOR SELECT
USING (auth.role() = 'authenticated');

CREATE POLICY alerts_insert
ON public.alerts
FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY alerts_update
ON public.alerts
FOR UPDATE
USING (auth.role() = 'authenticated');

-- ==============================================================================
-- AUDIT LOG POLICIES
-- ==============================================================================

CREATE POLICY audit_logs_insert_service
ON public.audit_logs
FOR INSERT
WITH CHECK (auth.role() = 'service_role');

CREATE POLICY audit_logs_read_admin
ON public.audit_logs
FOR SELECT
USING (auth.role() = 'service_role');

CREATE POLICY audit_logs_no_update
ON public.audit_logs
FOR UPDATE
USING (FALSE);

CREATE POLICY audit_logs_no_delete
ON public.audit_logs
FOR DELETE
USING (FALSE);

-- ==============================================================================
-- TRIGGER FUNCTION FOR updated_at
-- ==============================================================================

CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- USERS trigger
CREATE TRIGGER update_users_timestamp
BEFORE UPDATE ON public.users
FOR EACH ROW
EXECUTE PROCEDURE update_modified_column();

-- PATIENTS trigger
CREATE TRIGGER update_patients_timestamp
BEFORE UPDATE ON public.patients
FOR EACH ROW
EXECUTE PROCEDURE update_modified_column();