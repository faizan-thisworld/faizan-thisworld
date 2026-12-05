// ✏️ EDIT THIS FILE - used by BOTH the API (worker) and the React app (as offline fallback)
export const resume = {
  profile: {
    name: 'Faizan Ahmed',
    title: 'Full Stack Developer · AI Engineer',
    roles: ['Full Stack Developer', 'REST API Designer', 'AI Engineer', 'CI/CD Enthusiast'],
    tagline: 'I build fast web apps, clean REST APIs, and practical AI features.',
    summary:
      'Full stack developer with 3+ years of experience shipping React front ends and Node/Python APIs, and adding LLM-powered features such as RAG chatbots and document search.',
    location: 'Hyderabad, India',
    email: 'faizan.thisworld@gmail.com',
    linkedin: 'https://linkedin.com/in/faizan-ahmed-',
    github: 'faizan-thisworld', // your GitHub username
    availability: 'Open to full-time roles',
  },
  skills: {
    Frontend: ['React', 'JavaScript', 'TypeScript', 'Vite', 'Tailwind', 'Next.js'],
    Backend: ['Node.js', 'Express', 'Python', 'FastAPI', 'REST', 'PostgreSQL'],
    'AI / ML': ['LLM APIs', 'RAG', 'Prompt Engineering', 'Embeddings'],
    DevOps: ['GitHub Actions', 'Docker', 'CI/CD', 'AWS', 'Cloudflare Workers'],
  },
  experience: [
    {
      role: 'Web Developer',
      company: 'Votigo Inc',
      period: '2023 - Present',
      points: [
        'Designed and built REST APIs serving 1M+ requests per day',
        'Shipped an LLM-powered support assistant that cut ticket handling time by 30%',
        'Set up CI/CD with automated tests, reducing release time from days to minutes',
      ],
    },
  ],
  projects: [
    {
      name: 'AI Document Q&A',
      description: 'Upload PDFs and ask questions. Retrieval-augmented generation with source citations.',
      tech: ['Python', 'FastAPI', 'RAG', 'Embeddings', 'React'],
      link: 'https://github.com/faizan-thisworld/ai-doc-qa',
      highlights: ['Chunking + vector search', 'Streaming answers'],
    },
    {
      name: 'Realtime Task Board',
      description: 'Kanban app with live collaboration and a documented REST + WebSocket API.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'REST', 'Docker'],
      link: 'https://github.com/faizan-thisworld/task-board',
      highlights: ['OpenAPI docs', '90% test coverage'],
    },
    {
      name: 'Edge Link Shortener',
      description: 'URL shortener running on Cloudflare Workers with analytics and rate limiting.',
      tech: ['Cloudflare Workers', 'TypeScript', 'REST', 'GitHub Actions'],
      link: 'https://github.com/faizan-thisworld/edge-links',
      highlights: ['Global edge deploy', 'CI/CD on every push'],
    },
  ],
}
