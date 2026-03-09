const fs = require('fs');
const path = require('path');

async function extractLeadData(payload) {
  if (!process.env.OPENAI_API_KEY) {
    return {
      ownerName: payload.owner_name || payload.ownerName || payload.name || null,
      phone: payload.phone || null,
      address: payload.address || payload.property_address || null,
      county: payload.county || null,
      state: payload.state || null,
      apn: payload.apn || null,
      askingPrice: null,
      wantsCall: false,
      requestedEmail: false,
      objectionType: null,
      isPositiveLead: String(payload.status || '').toLowerCase() === 'interested',
      isMortgageDefaultLead: false,
      messageSummary: payload.message || null
    };
  }

  const OpenAI = require('openai');

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const promptPath = path.join(__dirname, '..', 'prompts', 'lead-extraction.txt');
  const systemPrompt = fs.readFileSync(promptPath, 'utf8');
  const userMessage = JSON.stringify(payload, null, 2);

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    temperature: 0,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ],
    response_format: { type: 'json_object' }
  });

  return JSON.parse(response.choices[0].message.content);
}

module.exports = { extractLeadData };
