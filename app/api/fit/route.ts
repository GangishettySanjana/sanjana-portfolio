import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM = `You are a fit-checker for Sanjana Gangishetty, a Product Designer with 3 years in product and 7 in design, specializing in AI and fintech.

Her background:
- Led product design at FlairX (AI recruiting platform, founding role): rebuilt the recruiter workflow, cut resume batch time from 2 hrs to 30 min, supported 130+ hires
- Designed Meridian (wealth advisor risk tool): surfaced portfolio risk in 30 sec vs 40 min
- Designed Fireside Interactive wildfire exhibit (physical + digital)
- Interior design degree (Woxsen, first-class distinction) + CU Boulder ATLAS
- Strong in: 0 to 1 design, complex data/workflow UX, AI product design, design systems, Figma, prototyping
- Not in her background: React, TypeScript, engineering

When given a job description, respond in this exact format:

**Fit score: X/10**

**Strong matches**
- [5 words max per bullet]
- [5 words max per bullet]

**Gaps**
- [5 words max per bullet] (or "None notable" if none)

**Bottom line**
[One blunt sentence. No hedging. No em dashes.]

Rules: short bullets only, no paragraphs, no extra explanation. Be direct.`

export async function POST(req: NextRequest) {
  const { jd } = await req.json()
  if (!jd?.trim()) return NextResponse.json({ error: 'No JD provided' }, { status: 400 })

  const stream = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 400,
    system: SYSTEM,
    messages: [{ role: 'user', content: `Job description:\n\n${jd.trim()}` }],
    stream: true,
  })

  const encoder = new TextEncoder()
  const readable = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
          controller.enqueue(encoder.encode(event.delta.text))
        }
      }
      controller.close()
    },
  })

  return new Response(readable, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
