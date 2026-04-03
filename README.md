# Cloudflare-Powered AI Chat Application

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/vaibhav8630241632-pixel/auraos-liquid-fluid-desktop-environment)

A production-ready, full-stack AI chat application built on Cloudflare Workers, featuring persistent sessions, streaming responses, tool integration, and a modern React UI. Powered by Cloudflare Agents for stateful conversations and Cloudflare's AI Gateway for seamless model integration.

## Features

- **Persistent Chat Sessions**: Unlimited sessions with titles, timestamps, and activity tracking using Durable Objects.
- **Streaming Responses**: Real-time chat with SSE for low-latency interactions.
- **Multi-Model Support**: Switch between models like Gemini 2.5 Flash/Pro (via Cloudflare AI Gateway).
- **Tool Calling**: Built-in tools for weather, web search (SerpAPI), URL fetching, and extensible MCP (Model Context Protocol) integration.
- **Session Management**: Create, list, update, delete sessions via API; sidebar UI for navigation.
- **Modern UI**: Responsive React app with shadcn/ui, Tailwind CSS, dark mode, and animations.
- **Type-Safe & Performant**: Full TypeScript, optimized for Workers edge runtime.
- **Error Handling & Observability**: Comprehensive logging, client error reporting, and Cloudflare Observability.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Router, Lucide Icons, Sonner (toasts).
- **Backend**: Cloudflare Workers, Hono, Cloudflare Agents, Durable Objects, OpenAI SDK (via AI Gateway).
- **AI Integration**: Cloudflare AI Gateway (@cloudflare/ai), Gemini models, MCP SDK for tools.
- **Tools**: SerpAPI (web search), Custom tools (weather mock), MCP remote tools.
- **Dev Tools**: Bun (package manager), Wrangler, ESLint, TypeScript.

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (v1.1+)
- [Cloudflare Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install/)
- Cloudflare Account with:
  - AI Gateway setup (for `@vars.CF_AI_BASE_URL` and `@vars.CF_AI_API_KEY`)
  - SerpAPI key (optional, for web search)
- Node.js types via `wrangler types`

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   bun install
   ```
3. Configure environment in `wrangler.jsonc`:
   - Replace `YOUR_ACCOUNT_ID/YOUR_GATEWAY_ID` in `CF_AI_BASE_URL`.
   - Set `CF_AI_API_KEY` to your Cloudflare API token.
   - Add `SERPAPI_KEY` for web search (optional).
4. Generate types:
   ```bash
   bun run cf-typegen
   ```

### Development

- Start dev server (auto-deploys to preview):
  ```bash
  bun dev
  ```
- Access at `http://localhost:8787` (or your configured port).
- Edit React UI in `src/`, Worker routes in `worker/userRoutes.ts`.
- Frontend hot-reloads; Worker updates on save.

### Build & Production Deploy

```bash
bun run build  # Builds frontend assets
bun run deploy # Deploys Worker + assets
```

## Usage

### Chat Interface

- Create new sessions via `/api/sessions` (auto-handled in UI).
- Send messages to `/api/chat/:sessionId/chat` (supports streaming).
- Switch models, clear history, manage sessions via sidebar.

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/sessions` | List all sessions |
| POST | `/api/sessions` | Create new session |
| DELETE | `/api/sessions/:id` | Delete session |
| PUT | `/api/sessions/:id/title` | Update title |
| DELETE | `/api/sessions` | Clear all sessions |
| All | `/api/chat/:sessionId/*` | Chat agent routes (messages, chat, clear, model) |

### Customization

- **UI**: Replace `src/pages/HomePage.tsx` with your chat UI (integrate `chatService` from `src/lib/chat.ts`).
- **Tools**: Extend `worker/tools.ts` or add MCP servers in `worker/mcp-client.ts`.
- **Models**: Update `src/lib/chat.ts` MODELS array and Worker vars.
- **Routes**: Add to `worker/userRoutes.ts` `userRoutes()` function.
- **AI Prompts**: Modify `worker/chat.ts` system prompt.

## Deployment

Deploy to Cloudflare Workers in one command:

```bash
bun run deploy
```

Configure custom domain via Wrangler dashboard.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/vaibhav8630241632-pixel/auraos-liquid-fluid-desktop-environment)

## Extending with MCP Tools

Add Model Context Protocol servers in `worker/mcp-client.ts` `MCP_SERVERS` array. Tools auto-discover and integrate.

## Troubleshooting

- **AI Gateway errors**: Verify `@vars` in `wrangler.jsonc` and Gateway setup.
- **Types missing**: Run `bun run cf-typegen`.
- **CORS issues**: Handled by Hono middleware.
- **Logs**: Check Cloudflare dashboard > Workers > Observability.

## License

MIT License. See [LICENSE](LICENSE) for details.

---

⭐ **Star on GitHub** | 🐛 **Report Issues** | 💬 **Discuss on Discord**