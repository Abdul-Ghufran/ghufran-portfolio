// Vercel serverless function: streams answers from a Groq-hosted model.
// Set GROQ_API_KEY in Vercel → Project → Settings → Environment Variables (free key at console.groq.com).
// Without a key the site falls back to the in-browser assistant automatically.
import { systemPrompt } from '../src/lib/knowledge.js'

type Msg = { role: 'user' | 'assistant'; content: string }

export async function POST(req: Request): Promise<Response> {
  const key = process.env.GROQ_API_KEY
  if (!key) return new Response('no-key', { status: 503 })

  let messages: Msg[] = []
  try {
    const body = (await req.json()) as { messages?: Msg[] }
    messages = (body.messages ?? [])
      .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }))
  } catch {
    return new Response('bad request', { status: 400 })
  }
  if (!messages.length) return new Response('bad request', { status: 400 })

  const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      temperature: 0.4,
      max_tokens: 500,
      stream: true,
      messages: [{ role: 'system', content: systemPrompt() }, ...messages],
    }),
  })
  if (!upstream.ok || !upstream.body) return new Response('upstream error', { status: 502 })

  // turn the SSE stream into plain text chunks
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()
  let buffer = ''
  const stream = upstream.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''
        for (const line of lines) {
          const data = line.replace(/^data:\s*/, '').trim()
          if (!data || data === '[DONE]') continue
          try {
            const delta = JSON.parse(data).choices?.[0]?.delta?.content
            if (delta) controller.enqueue(encoder.encode(delta))
          } catch {
            /* ignore keep-alive lines */
          }
        }
      },
    }),
  )
  return new Response(stream, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
}
