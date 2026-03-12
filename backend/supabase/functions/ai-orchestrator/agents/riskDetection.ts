export async function analyzeRisk(safeText: string): Promise<string> {
    const GROQ_API_KEY = Deno.env.get('GROQ_API_KEY');
    
    // If no API key is provided, provide a heuristic or mock risk
    if (!GROQ_API_KEY) {
        if (safeText.toLowerCase().includes('spike') || safeText.toLowerCase().includes('drop')) {
            return "MODERATE TO HIGH RISK DETECTED (Mock)";
        }
        return "STABLE RISK (Mock)";
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${GROQ_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'llama-3.3-8b-instant',
            messages: [
                { role: 'system', content: 'You are a clinical AI risk detection agent. Analyze the provided clinical timeline snippet and output ONLY a short, single-sentence risk summary (e.g., HIGH SEPSIS RISK, MODERATE CARDIAC RISK, or LOW RISK STABLE).' },
                { role: 'user', content: `Here is the redacted timeline:\n${safeText}` }
            ],
            temperature: 0.2,
        })
    });

    if (!response.ok) {
        console.error('Groq Risk API Error', await response.text());
        return "UNKNOWN RISK";
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
}
