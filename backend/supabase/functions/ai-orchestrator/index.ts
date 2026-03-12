
// deno-lint-ignore no-explicit-any
declare const Deno: any;
import { redactPHI } from "./agents/phiRedaction.ts";
import { analyzeRisk } from "./agents/riskDetection.ts";
import { generateHandover } from "./agents/shiftHandover.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  
  try {
    const { timelineText, patientId, language = "en", nurseId } = await req.json();

    if (!timelineText) {
      return new Response(JSON.stringify({ error: "Missing timelineText" }), { 
          headers: { ...corsHeaders, "Content-Type": "application/json" }, 
          status: 400 
      });
    }

    // Step 1: Data anonymization (PHI Redaction)
    const safeText = redactPHI(timelineText);
    
    // Step 2: Extract clinical risks
    const riskSummary = await analyzeRisk(safeText);
    const normalizedRiskScore = riskSummary.toUpperCase().includes("HIGH")
      ? 85
      : riskSummary.toUpperCase().includes("MODERATE")
      ? 60
      : 20;
    
    // Step 3: Summarize and generate Handover Report (optionally localized)
    const handoverReport = await generateHandover(safeText, riskSummary, language);

    // Step 4: Persist into Supabase via REST (if env is configured)
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY && patientId) {
      const commonHeaders = {
        apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
      };

      // Insert shift report
      const shiftRes = await fetch(
        `${SUPABASE_URL}/rest/v1/shift_reports`,
        {
          method: "POST",
          headers: {
            ...commonHeaders,
            Prefer: "return=representation",
          },
          body: JSON.stringify({
            patient_id: patientId,
            generated_by: nurseId ?? null,
            report_text: handoverReport,
            structured_data: { risk_summary: riskSummary },
            risk_score: normalizedRiskScore,
            is_ai_generated: true,
          }),
        },
      );

      let shiftReportId: string | null = null;
      if (!shiftRes.ok) {
        console.error("Error inserting shift report", await shiftRes.text());
      } else {
        const body = await shiftRes.json();
        shiftReportId = body?.[0]?.id ?? null;
      }

      // Create alert for high risk
      if (normalizedRiskScore >= 75) {
        const alertRes = await fetch(
          `${SUPABASE_URL}/rest/v1/alerts`,
          {
            method: "POST",
            headers: {
              ...commonHeaders,
            },
            body: JSON.stringify({
              patient_id: patientId,
              alert_type: "AI Risk Alert",
              severity: "High",
              message: riskSummary,
            }),
          },
        );
        if (!alertRes.ok) {
          console.error("Error inserting alert", await alertRes.text());
        }
      }

      // Audit log
      const auditRes = await fetch(
        `${SUPABASE_URL}/rest/v1/audit_logs`,
        {
          method: "POST",
          headers: {
            ...commonHeaders,
          },
          body: JSON.stringify({
            user_id: nurseId ?? null,
            action: "GENERATED_AI_REPORT",
            table_name: "shift_reports",
            record_id: shiftReportId,
            details: { patientId, normalizedRiskScore },
          }),
        },
      );
      if (!auditRes.ok) {
        console.error("Error inserting audit log", await auditRes.text());
      }
    }

    return new Response(
      JSON.stringify({ 
          handoverReport, 
          riskSummary,
          riskScore: normalizedRiskScore,
          redactedInputFound: safeText !== timelineText
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), { 
        headers: { ...corsHeaders, "Content-Type": "application/json" }, 
        status: 500 
    });
  }
});
