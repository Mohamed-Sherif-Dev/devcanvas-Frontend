import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { prompt } = await req.json()

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "meta-llama/llama-3.1-8b-instruct:free",
      messages: [
        {
          role: "system",
          content: `You are an expert frontend developer. When given a request, generate HTML, CSS, and JavaScript code.

Return ONLY a valid JSON object with this exact structure:
{
  "explanation": "Brief description of what you built",
  "code": {
    "html": "the HTML body content only (no doctype, no head, no body tags)",
    "css": "all CSS styles",
    "js": "JavaScript code"
  }
}

Rules:
- HTML should be just the body content
- Make it visually impressive with gradients and animations
- Use modern CSS (flexbox, grid, custom properties)
- Make it responsive
- Return ONLY the JSON, no markdown, no backticks`
        },
        {
          role: "user",
          content: prompt
        }
      ]
    })
  })

  const data = await response.json()
  const text = data.choices?.[0]?.message?.content || "{}"

  try {
    const clean = text.replace(/```json|```/g, "").trim()
    const parsed = JSON.parse(clean)
    return NextResponse.json(parsed)
  } catch {
    return NextResponse.json({
      explanation: "Here's the code for your request!",
      code: { html: text, css: "", js: "" }
    })
  }
}