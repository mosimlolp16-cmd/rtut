# RTUT AI

RTUT is a Russian-first AI research assistant. It interprets natural-language requests, searches the web with OpenAI's built-in web search tool, synthesizes information, and presents a structured report with source links.

## Features

- Natural-language intent understanding (for example, "find me a report about leaves").
- Web research through the Responses API `web_search` tool.
- Source list with clickable links.
- Output formats: report, summary, deep research, simple explanation, presentation outline.
- Responsive dark interface with readable typography and structured Markdown rendering.

## Run locally

1. Install Node.js 20.9+.
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your OpenAI API key to `OPENAI_API_KEY`.
5. Start: `npm run dev`.
6. Open http://localhost:3000.

## Environment

- `OPENAI_API_KEY` — required. Keep this secret and only on the server.
- `OPENAI_MODEL` — optional; defaults to `gpt-4.1-mini`.

The app uses the OpenAI Responses API and its web search tool. API usage is billed to the API account associated with the key. ChatGPT subscriptions do not include API credits.

## Deploy

Deploy as a Next.js app on Vercel or another Node.js host. Add the same environment variables in the hosting provider's secret settings. Never commit `.env.local` or expose API keys in client-side code.
