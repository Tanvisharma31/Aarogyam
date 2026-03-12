

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  
  try {
    const { query, patientContext } = await req.json();

    const GROQ_API_KEY = Deno.env.get('GROQ_API_KEY');
    
    if (!GROQ_API_KEY) {
        return new Response(
            JSON.stringify({ reply: "(Mock AI) I am a demo. Please add GROQ_API_KEY to Edge Function environment to enable real intelligence." }),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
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
                { role: 'system', content: `You are Aarogyam AI, an advanced Clinical AI Assistant. You help nurses and doctors. Be helpful, strictly medical, and concise. Current context: ${patientContext || 'None'}` },
                { role: 'user', content: query || '' }
            ],
            temperature: 0.4,
        })
    });

    if (!response.ok) {
        throw new Error(await response.text());
    }

    const data = await response.json();
    return new Response(
      JSON.stringify({ reply: data.choices[0].message.content.trim() }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), { 
        headers: { ...corsHeaders, "Content-Type": "application/json" }, 
        status: 500 
    });
  }
});
