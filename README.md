# AI Quotation Generator

A lightweight, browser-based prototype that uses Claude AI to generate professional quotation messages for bulk enquiries — saving business owners time when responding to customers across WhatsApp, Email, and SMS.

---

## Features

- **Institution-aware** — adapts language for schools, hospitals, corporates, NGOs, government bodies, and retail/SME customers
- **Dynamic product list** — add or remove products and quantities on the fly
- **Multi-channel** — generates messages optimised for WhatsApp, Email, or SMS
- **Tone selector** — professional, friendly, or concise output
- **One-click copy** — instantly copy the generated message to paste anywhere

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JS |
| AI | Anthropic Claude API (claude-sonnet-4) |
| Fonts | DM Sans, DM Mono (Google Fonts) |
| Icons | Tabler Icons |

**Skills involved:** LLMs, prompt engineering, text generation, WhatsApp/messaging API integration, basic backend integration.

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/Eshwaar881/AI-Quotation-Generator-.git
cd AI-Quotation-Generator-
```

### 2. Add your API key

Open `app.js` and replace the placeholder:

```js
const ANTHROPIC_API_KEY = "YOUR_API_KEY_HERE";
```

> ⚠️ **Security note:** For production use, never expose your API key client-side. Route requests through a backend proxy (Node.js, Python Flask, etc.) that injects the key server-side.

### 3. Open in browser

No build step required. Just open `index.html` in your browser:

```bash
open index.html
# or drag and drop index.html into Chrome/Firefox
```

---

## Project Structure

```
ai-quotation-generator/
├── index.html     — markup and layout
├── style.css      — all styling and responsive design
├── app.js         — AI integration logic and interactivity
└── README.md      — this file
```

---

## How It Works

1. Customer selects their institution type and fills in products + quantities
2. Owner (or customer-facing portal) picks the channel and desired tone
3. On clicking **Generate quotation**, the app sends a structured prompt to the Claude API
4. Claude returns a ready-to-send message tailored to the institution, channel, and tone
5. Owner copies and pastes it directly into WhatsApp, email, or SMS

---

## Roadmap

- [ ] WhatsApp Business API — send directly from the tool
- [ ] Product catalogue — pre-load SKUs so customers pick from a dropdown
- [ ] Price lookup — connect to inventory sheet for real-time pricing
- [ ] Quote history — log and track every generated quotation
- [ ] Backend proxy — secure API key handling via Node/Python server

---

## License

MIT — free to use and modify.
