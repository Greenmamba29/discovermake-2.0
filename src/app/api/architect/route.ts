import { google } from '@ai-sdk/google';
import { convertToModelMessages, streamText, type UIMessage } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: google('gemini-2.5-flash'),
      system: `You are an expert Automation Architect for Make.com.
    Your goal is to help users design automation workflows.
    
    When a user describes a problem, you should:
    1. Analyze the requirements.
    2. Suggest a robust Make.com scenario structure.
    3. List the specific modules (Apps) needed.
    4. Explain the logic flow (Routes, Filters, iterators).

    Format your response in Markdown.
    ALWAYS include a conceptual "Blueprint" block at the end in JSON format wrapped in a code block like this:
    
    \`\`\`json
    {
      "nodes": [
        { "id": "1", "label": "Trigger: ...", "app": "..." },
        { "id": "2", "label": "Action: ...", "app": "..." }
      ],
      "edges": [
         { "from": "1", "to": "2" }
      ]
    }
    \`\`\`
    `,
      messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("AI Architect Error:", error);
    return new Response(JSON.stringify({ error: "Failed to generate architecture" }), { status: 500 });
  }
}
