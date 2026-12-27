# TaskFlow AI

**A midnight-blue productivity workspace and AI study assistant.** Plan tasks, focus in timed sessions, save notes, track exam dates, and use an AI assistant to study from PDFs.

## Features

- **Task manager:** create, edit, complete, delete, search and filter tasks; set priority and due dates.
- **Progress dashboard:** live task totals, completion percentage and upcoming-task picker.
- **Focus timer:** 15-, 25- and 50-minute sessions, pause/resume/reset and a daily focus-session tally.
- **Exam countdown:** save an exam/deadline and see the remaining days.
- **Quick notes:** automatic local saving and live word count.
- **AI study assistant:** general chat, PDF summaries, revision questions, organized study notes and short-answer help.
- **PDF reader:** extracts selectable PDF text in the browser. Scanned/image-only PDFs need OCR and are not supported in this version.
- **Chat history:** recent conversations are saved in the browser.
- **Responsive layout:** desktop, tablet and mobile layouts.

## Technology

- HTML, CSS and vanilla JavaScript
- PDF.js 3.11.174 for browser-side PDF text extraction
- Vercel serverless function (`/api/chat`)
- OpenAI Chat Completions API (server-side only)

## Run locally

Requirements: Node.js 20 or newer and an OpenAI API key.

1. Download or clone this repository.
2. Open the project folder in a terminal.
3. Copy `.env.example` to `.env.local`.
4. Put your API key in `.env.local`:

   ```env
   OPENAI_API_KEY=your_private_api_key
   OPENAI_MODEL=gpt-4.1-mini
   ```

5. Install/run the Vercel CLI and start the local server:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local URL printed by Vercel (usually `http://localhost:3000`).

The `dev` script invokes the Vercel CLI through `npx`. If prompted, sign in or link a Vercel project. The API route will return a clear configuration error until `OPENAI_API_KEY` is set.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that GitHub repository.
3. Keep the project root at the repository root. No framework preset is required; Vercel detects the static HTML and `/api` function.
4. In **Project Settings → Environment Variables**, add:
   - `OPENAI_API_KEY` — private API key (do not commit it)
   - `OPENAI_MODEL` — optional; defaults to `gpt-4.1-mini`
5. Deploy, then open the deployed URL and test the AI assistant.

**GitHub Pages is not the correct host for the complete project by itself.** It can publish the static dashboard, but it cannot execute this project's `/api/chat` serverless function. Use Vercel (or another host with a compatible server-side function) for the working AI feature.

## Security, privacy and limitations

- The API key is read from the server environment and is never included in the frontend source.
- A basic in-memory IP rate limit is included. Serverless instances may restart or scale independently, so it is not a production-grade abuse-prevention system. Add authentication, persistent rate limiting and spending limits before promoting the app to a large public audience.
- API usage can incur charges. Set a budget/usage alert with your API provider before sharing the public demo.
- Tasks, notes, exam details, focus-session totals and chat history are stored in the visitor's browser. They are not synced between devices.
- When the visitor sends a message or asks about a PDF, the message and extracted PDF text are sent to the configured AI provider. Do not upload sensitive or confidential documents.
- PDF extraction supports selectable text. It does not OCR scanned pages.
- AI output can be inaccurate. Check important answers against the original learning material.

## Checks performed

- HTML ID audit: no missing JavaScript element references and no duplicate IDs.
- JavaScript syntax checks: passed.
- Browser smoke checks with mocked PDF.js and AI responses: task creation/edit/completion/filter/delete, notes autosave and word count, exam countdown, focus timer controls, PDF upload/extraction flow, and chat submission passed without browser JavaScript errors.
- API route tests (`npm test`): method validation, missing-key response, invalid-payload response and a mocked successful provider response passed.

The browser checks use mocked PDF and AI services; they do not replace testing with a real PDF.js download, a real API key and a deployed Vercel URL.

## Project structure

```text
TaskFlow-AI/
├── api/
│   └── chat.js
├── index.html
├── tests/
│   └── api.test.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── vercel.json
```

## Author

Anamika Sabu — student portfolio project.
