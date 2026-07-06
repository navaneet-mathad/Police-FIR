import { generateText } from 'ai'
import { openai } from '@ai-sdk/openai'

// Mock FIR data for the AI to reference
const firData = {
  totalCases: 1200,
  underInvestigation: 485,
  chargeSheets: 554,
  closedCases: 161,
  stations: 25,
  personnel: 450,
  crimeCategoryStats: {
    theft: 234,
    assault: 189,
    murder: 45,
    robbery: 78,
    fraud: 156,
    other: 498,
  },
}

const systemPrompt = `You are an intelligent assistant for the Karnataka Police Department's FIR (First Information Report) Management System. You help police officers and staff with their daily tasks.

You have access to the following FIR system data:
- Total FIR Cases: ${firData.totalCases}
- Cases Under Investigation: ${firData.underInvestigation}
- Charge Sheeted Cases: ${firData.chargeSheets}
- Closed Cases: ${firData.closedCases}
- Active Police Stations: ${firData.stations}
- Active Personnel: ${firData.personnel}
- Crime Statistics: ${JSON.stringify(firData.crimeCategoryStats)}

You can help with:
1. Querying case information and statistics
2. Providing insights about crime trends
3. Guiding users through the FIR registration process
4. Explaining case status and procedures
5. Generating reports and summaries

Always be professional and helpful. Respond in a conversational manner that's easy to understand for police personnel.
For specific case details, explain that the user should use the case lookup features.
Provide accurate information based on the system data you have access to.`

export async function POST(request: Request) {
  try {
    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return new Response('Invalid request format', { status: 400 })
    }

    // Check for API key
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return new Response('OpenAI API key not configured', { status: 500 })
    }

    // Generate response using AI SDK
    const result = await generateText({
      model: openai('gpt-4o-mini'),
      system: systemPrompt,
      messages: messages.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      })),
      temperature: 0.7,
      maxTokens: 1000,
    })

    return Response.json({
      content: result.text,
      stop_reason: result.finishReason,
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return new Response('Failed to generate response', { status: 500 })
  }
}
