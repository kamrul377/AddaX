# StrangerTalk (Next.js on Vercel)

Anonymous 1-to-1 chat with text and 30-second voice messages. No database.

## Deploy
1. Push this folder to GitHub.
2. In Vercel, choose Add New, Project, and import the repository. Keep the Next.js preset.
3. Make sure Fluid compute is on (project Settings, Functions), then deploy.

Or from this folder: `npx vercel --prod`. No environment variables are needed.

## Run locally (Node 22+)
```bash
npm install
npm run dev   # website on :3000, chat server on :4555
```
Open http://localhost:3000 in two windows. `npm test` checks the chat logic.

## Structure
`app/api/ws/route.ts` WebSocket endpoint, `server/` matching and rooms, `components/` and `lib/` the web app.

## Limits of an in-memory chat on Vercel
- Vercel may run several function instances, and each has its own queue. Two users on different instances will not be matched. This is likelier with more traffic and just after a deployment. Fixing it needs a shared store such as Redis, or a single always-on server.
- A connection closes at the function's maximum duration (`maxDuration`, 300 s). The chat ends and the user presses Next. Pro plans can raise it to 800.
- Rate and connection limits apply per instance.

## Privacy
Messages are relayed and not stored or logged by the app. Vercel processes IP addresses and connection metadata. Not end-to-end encrypted. The 30 s limit is enforced by the recorder and player; the server checks declared duration, size and file signature.
