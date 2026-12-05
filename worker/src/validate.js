const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const str = (v) => (typeof v === 'string' ? v.trim() : '')
const isObj = (b) => b && typeof b === 'object' && !Array.isArray(b)

export function validateContact(b) {
  if (!isObj(b)) return { ok: false, error: 'Body must be a JSON object' }
  const name = str(b.name), email = str(b.email), message = str(b.message)
  if (name.length < 2 || name.length > 80) return { ok: false, error: 'name must be 2-80 characters' }
  if (!EMAIL.test(email) || email.length > 120) return { ok: false, error: 'email is not valid' }
  if (message.length < 10 || message.length > 2000) return { ok: false, error: 'message must be 10-2000 characters' }
  return { ok: true, value: { name, email, message, honeypot: str(b.website) } }
}

export function validateAsk(b) {
  const question = isObj(b) ? str(b.question) : ''
  if (question.length < 3 || question.length > 300) return { ok: false, error: 'question must be 3-300 characters' }
  return { ok: true, value: { question } }
}

export function validateMatch(b) {
  const jobDescription = isObj(b) ? str(b.jobDescription) : ''
  if (jobDescription.length < 40 || jobDescription.length > 4000)
    return { ok: false, error: 'jobDescription must be 40-4000 characters' }
  return { ok: true, value: { jobDescription } }
}
