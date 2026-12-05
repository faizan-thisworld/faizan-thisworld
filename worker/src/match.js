// Deterministic skill matching (fast, free, explainable). The LLM only writes the summary.
const ALIASES = {
  'node.js': ['node.js', 'nodejs', 'node'],
  'next.js': ['next.js', 'nextjs'],
  'llm apis': ['llm', 'llms', 'large language model', 'openai', 'gpt'],
  rag: ['rag', 'retrieval-augmented', 'retrieval augmented'],
  'ci/cd': ['ci/cd', 'ci cd', 'continuous integration', 'continuous delivery'],
  rest: ['rest', 'restful', 'rest api', 'rest apis'],
  postgresql: ['postgresql', 'postgres'],
  tailwind: ['tailwind', 'tailwindcss'],
  'prompt engineering': ['prompt engineering', 'prompting'],
  embeddings: ['embeddings', 'vector search', 'vector database'],
  'github actions': ['github actions'],
  'cloudflare workers': ['cloudflare workers', 'serverless'],
  aws: ['aws', 'amazon web services'],
}

const KNOWN_TECH = [
  'python', 'java', 'golang', 'rust', 'c#', 'c++', 'php', 'ruby', 'kotlin', 'swift', 'javascript', 'typescript',
  'react', 'vue', 'angular', 'svelte', 'next.js', 'django', 'flask', 'fastapi', 'spring', 'express', 'node.js', '.net',
  'graphql', 'rest', 'grpc', 'websocket', 'kafka', 'rabbitmq', 'redis', 'mongodb', 'postgresql', 'mysql', 'dynamodb',
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'jenkins', 'github actions', 'ci/cd',
  'llm', 'rag', 'langchain', 'pytorch', 'tensorflow', 'machine learning', 'embeddings', 'prompt engineering',
  'tailwind', 'vite', 'jest', 'cypress', 'playwright',
]

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')
const has = (text, term) => new RegExp(`(^|[^a-z0-9+#.])${esc(term)}(?![a-z0-9+#])`, 'i').test(text)
const termsFor = (skill) => ALIASES[skill.toLowerCase()] || [skill.toLowerCase()]

export function matchSkills(jobText, skillGroups) {
  const text = jobText.toLowerCase()
  const mySkills = Object.values(skillGroups).flat()
  const myTerms = new Set(mySkills.flatMap(termsFor))

  const matched = mySkills.filter((s) => termsFor(s).some((t) => has(text, t)))
  const gaps = KNOWN_TECH.filter((t) => has(text, t) && !myTerms.has(t) && !(ALIASES[t] || []).some((a) => myTerms.has(a)))
    .filter((t) => !mySkills.some((s) => termsFor(s).includes(t)))

  const total = matched.length + gaps.length
  const score = total ? Math.round((matched.length / total) * 100) : 0
  return { score, matched, gaps }
}
