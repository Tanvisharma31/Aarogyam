declare const Deno: {
    env: {
        get(key: string): string | undefined;
    };
};

export async function generateHandover(
    safeText: string,
    riskAnalysis: string,
    language: string = "en",
): Promise<string> {
    const GROQ_API_KEY = Deno.env.get('GROQ_API_KEY');
    
    // If no API key is provided, return a structured mock response
    if (!GROQ_API_KEY) {
        return `✨ AI Shift Handover Report (MOCK)\n\nLanguage: ${language}\n\nTimeline Summary:\n${safeText}\n\nClinical Risk:\n${riskAnalysis}\n\nKey Actions: Ensure constant monitoring. Update EHR.`;
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${GROQ_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages: [
                {
                    role: 'system',
                    content: `You are a professional medical handover generation AI.
Output language: ${language === "en" ? "English" : language}.
Format the output as a structured handover report. Include:
1. Vitals & Clinical Changes
2. Medications/Treatments given
3. Risk Assessment (incorporate this: ${riskAnalysis})
4. Recommendations for next shift.
Do not use patient names or PII. Be concise and professional.`,
                },
                { role: 'user', content: `Clinical timeline:\n${safeText}` },
            ],
            temperature: 0.3,
        })
    });

    if (!response.ok) {
        console.error('Groq Handover API Error', await response.text());
        throw new Error('Failed to generate Handover report via LLM.');
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
}
