export const DEFAULT_MODEL = '@cf/google/gemma-4-26b-a4b-it'

// Different Workers AI models return different shapes; handle the common ones
export function extractText(out) {
  if (typeof out === 'string') return out.trim()
  const t = out?.response ?? out?.choices?.[0]?.message?.content ?? out?.result?.response ?? ''
  return String(t).trim()
}

export async function runAI(env, messages, maxTokens = 300) {
  const model = env.AI_MODEL || DEFAULT_MODEL
  const out = await env.AI.run(model, { messages, max_tokens: maxTokens })
  const text = extractText(out)
  if (!text) throw new Error('Empty AI response')
  return { text, model }
}
