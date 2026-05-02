# 🌌 Cosmic AI Command Center

> *"All systems nominal. Neural pathways engaged."*

A futuristic AI dashboard with cosmic aesthetics — chat with multiple AI models, search the web in real-time, all wrapped in a stunning particle cosmos interface.

**[🚀 Live Demo](https://cosmic-ai-command.vercel.app)**

![Cosmic AI Command Center](./public/og.png)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎨 **Cosmic Particle Background** | Animated starfield, nebula flows, and shooting stars rendered on HTML5 Canvas |
| 🤖 **Multi-Model AI Chat** | Primary: DeepSeek-v4, Fallback: Qwen 3.6 Flash |
| 🔍 **Web Search Mode** | Toggle real-time web search via Perplexity with source citations |
| 🪟 **Glassmorphism UI** | Dark cosmic theme with blur cards, glow effects, and animated borders |
| 📊 **Live System Metrics** | Neural cores, TOPS, knowledge base, connected nodes |
| ⌨️ **Typewriter Welcome** | Cinematic intro animation |
| 📱 **Fully Responsive** | Works on desktop, tablet, and mobile |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **UI Components** | [shadcn/ui v4](https://ui.shadcn.com/) (Base UI) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Background** | Vanilla Canvas 2D (custom particle engine) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **AI APIs** | DeepSeek, Qwen (Aliyun), Perplexity |
| **Deployment** | [Vercel](https://vercel.com/) |
| **Font** | Geist (by Vercel) |

---

## 🚀 Quick Start

### 1. Clone

```bash
git clone https://github.com/algojogacor/cosmic-ai-command.git
cd cosmic-ai-command
```

### 2. Install

```bash
npm install
```

### 3. Set up API Keys

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your API keys:

```env
DEEPSEEK_API_KEY=sk-your-deepseek-key-here    # https://platform.deepseek.com/api_keys
QWEN_API_KEY=sk-your-qwen-key-here            # https://dashscope.console.aliyun.com/apiKey
PERPLEXITY_API_KEY=pplx-your-perplexity-key   # https://www.perplexity.ai/settings/api
```

> 💡 **All three are optional.** The app degrades gracefully:
> - No DeepSeek → falls back to Qwen
> - No Qwen → falls back to offline mode
> - No Perplexity → search toggle hidden

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📖 Usage

### Basic Chat
Type your message in the terminal input and press **Enter**. The AI responds with cosmic flair.

### Web Search
Click the **🔍 magnifying glass** icon (turns cyan when active), then type your query. The AI searches the web in real-time via Perplexity and returns cited results.

### Model Indicator
The header shows which model is currently active:
- `deepseek-v4` — Default chat
- `perplexity-sonar` — Web search mode
- `qwen3.6` — Fallback (if DeepSeek is unavailable)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # Chat API (DeepSeek → Qwen → Perplexity)
│   ├── globals.css           # Cosmic theme + animations
│   ├── layout.tsx            # Root layout + ThemeProvider
│   └── page.tsx              # Main dashboard
├── components/
│   ├── ui/                   # shadcn/ui components
│   └── CosmicBackground.tsx  # Particle cosmos (Canvas 2D)
└── lib/
    └── utils.ts              # Utility functions
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| **Background** | `#050510` (deep space) |
| **Primary** | `#7c5cfc` (cosmic purple) |
| **Accent** | `#06b6d4` (cyan), `#ec4899` (pink) |
| **Glass** | `rgba(10,10,30,0.6)` + `backdrop-blur(20px)` |
| **Font** | Geist Sans + Geist Mono |

---

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Set environment variables in Vercel dashboard or via CLI:
vercel env add DEEPSEEK_API_KEY
vercel env add QWEN_API_KEY
vercel env add PERPLEXITY_API_KEY

# Deploy
vercel deploy --prod
```

Or connect your GitHub repo to Vercel for automatic deployments.

---

## 🔒 Security

- `.env.local` is gitignored — never commit real API keys
- API keys are server-side only (Next.js API routes)
- No keys exposed to the browser
- See `.env.example` for required variables

---

## 📝 License

MIT — feel free to use, modify, and share!

---

## 🙏 Credits

Built with ❤️ by [Arya Rizky](https://github.com/algojogacor) using:
- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [DeepSeek](https://deepseek.com/)
- [Perplexity](https://perplexity.ai/)
- [Qwen](https://tongyi.aliyun.com/)

---

*"Ready to explore the universe of knowledge."* 🌠
