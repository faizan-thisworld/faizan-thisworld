const json = (schema) => ({ content: { 'application/json': { schema } } })
const ok = (description = 'OK') => ({ 200: { description } })

export const openApiSpec = {
  openapi: '3.0.3',
  info: { title: 'Resume API', version: '1.0.0', description: 'REST API behind my portfolio. Includes AI endpoints powered by Cloudflare Workers AI.' },
  paths: {
    '/api/health': { get: { summary: 'Health check', responses: ok() } },
    '/api/resume': { get: { summary: 'Full resume', responses: ok() } },
    '/api/profile': { get: { summary: 'Profile', responses: ok() } },
    '/api/experience': { get: { summary: 'Work experience', responses: ok() } },
    '/api/skills': {
      get: { summary: 'Skills (optionally by category)', parameters: [{ name: 'category', in: 'query', schema: { type: 'string' } }], responses: ok() },
    },
    '/api/projects': {
      get: { summary: 'Projects (optionally filtered by tech)', parameters: [{ name: 'tech', in: 'query', schema: { type: 'string' } }], responses: ok() },
    },
    '/api/ask': {
      post: {
        summary: 'Ask the resume a question (LLM, grounded in resume data)',
        requestBody: { required: true, ...json({ type: 'object', required: ['question'], properties: { question: { type: 'string', minLength: 3, maxLength: 300 } } }) },
        responses: { ...ok('Answer'), 400: { description: 'Validation error' }, 429: { description: 'Rate limited' }, 503: { description: 'AI unavailable' } },
      },
    },
    '/api/match': {
      post: {
        summary: 'Match a job description against skills',
        requestBody: { required: true, ...json({ type: 'object', required: ['jobDescription'], properties: { jobDescription: { type: 'string', minLength: 40, maxLength: 4000 } } }) },
        responses: { ...ok('Match result'), 400: { description: 'Validation error' }, 429: { description: 'Rate limited' } },
      },
    },
    '/api/contact': {
      post: {
        summary: 'Send a contact message',
        requestBody: { required: true, ...json({ type: 'object', required: ['name', 'email', 'message'], properties: { name: { type: 'string' }, email: { type: 'string', format: 'email' }, message: { type: 'string' } } }) },
        responses: { 202: { description: 'Accepted' }, 400: { description: 'Validation error' }, 429: { description: 'Rate limited' } },
      },
    },
  },
}

export const docsHtml = `<!doctype html><html><head><meta charset="utf-8"><title>Resume API docs</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.17.14/swagger-ui.css"></head>
<body><div id="swagger"></div>
<script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.17.14/swagger-ui-bundle.js"></script>
<script>window.ui = SwaggerUIBundle({ url: '/api/openapi.json', dom_id: '#swagger' })</script></body></html>`
