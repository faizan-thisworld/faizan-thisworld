# Full Stack + AI Developer Portfolio

React (GitHub Pages) -> your own REST API (Cloudflare Worker) -> LLM (Cloudflare Workers AI). Tests + CI/CD on GitHub Actions.

## 1. Edit your content
`shared/resume.js` is the single source of truth (used by the API and the site).
Also set `ALLOWED_ORIGIN` in `worker/wrangler.toml` to `https://<your-github-username>.github.io`.

## 2. Deploy the API (about 3 minutes)
    cd worker
    npm install
    npx wrangler login
    npx wrangler deploy
Copy the URL it prints, e.g. `https://resume-api.<your-subdomain>.workers.dev`.
Check it: open `<url>/api/docs` for the Swagger page.

No API key needed: Workers AI is a binding. Free plan = 10,000 Neurons/day, so the AI endpoints
return a friendly 503 if the day's allowance is used up. Change `AI_MODEL` in `wrangler.toml` to any
model that is free on your plan (see the Workers AI model catalog).

## 3. Deploy the site
1. Push this folder to a GitHub repo (branch `main`).
2. Settings -> Pages -> Source: **GitHub Actions**.
3. Settings -> Secrets and variables -> Actions -> **Variables** -> New: `API_URL` = your Worker URL.
4. Push again (or re-run the workflow). Site: `https://<user>.github.io/<repo>/`

## Local development
    cd worker && npx wrangler dev        # API on :8787 (AI binding needs wrangler login)
    npm install && npm run dev           # site on :5173
    npm test                             # web tests;  cd worker && npm test  for API tests

## Optional
- **Store contact messages:** `npx wrangler kv namespace create CONTACT_KV`, paste the id into `wrangler.toml`, uncomment the block, redeploy.
- **Auto-deploy the API from CI:** add secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and variable `DEPLOY_WORKER=true`.
- Rate limiting in the Worker is best-effort (in memory). For strict limits add a Cloudflare Rate Limiting rule.
