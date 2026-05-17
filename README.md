<div align="center">
  <br />
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/sparkles.svg" width="60" alt="DevPilot AI Logo" />
  <h1>🚀 DevPilot AI</h1>
  <p>
    <strong>Enterprise AI Engineering Platform & Startup Architect Copilot</strong>
  </p>
  <p>
    A premium, production-ready SaaS dashboard built to design, analyze, and manage generative AI products with confidence. 
  </p>
  
  <p align="center">
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://ai.google.dev/"><img src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white" alt="Google Gemini API" /></a>
  </p>
</div>

<hr />

## ✨ Overview

**DevPilot AI** is a state-of-the-art SaaS platform designed for engineering teams and startup founders. It acts as your AI Architect Copilot, instantly transforming raw software ideas into highly structured engineering plans, complete with tech stacks, monetization strategies, and actionable roadmaps.

Built with a stunning **dark glassmorphism UI**, the dashboard provides a centralized workspace for monitoring API usage, managing AI models, tracking automated workflows, and sharing architectural reports.

---

## 🎯 Key Features

- **🧠 AI Requirement Analyzer**: Powered by Google's latest **Gemini 2.5 Flash** model. Describe your software concept, and instantly receive a comprehensive project breakdown.
- **🎨 Premium UI/UX**: Built with Tailwind CSS, featuring advanced glassmorphism, glowing micro-interactions, responsive grid collapsing, and animated blob lighting.
- **📊 Advanced Analytics Dashboard**: Real-time `recharts` integration showing Model Throughput, Inference Budget, and Aggregate API Usage over time.
- **💾 Local Edge Persistence**: Automatically saves generated AI architectures and project history to local storage without requiring complex external database provisioning.
- **📄 Native PDF Export**: One-click professional PDF exports of your structured AI reports to share with stakeholders.
- **📝 Markdown Support**: Fully rendered markdown responses with typography hierarchies and syntax highlighting.
- **📱 Mobile-First Design**: Seamless responsive layouts with a sticky bottom navigation bar tailored for mobile browsers.

---

## 📸 Platform Previews

> *(Placeholders for your stunning dashboard screenshots)*

| AI Architect Copilot | Analytics Dashboard |
|:---:|:---:|
| `<img src="https://via.placeholder.com/600x350/020617/38bdf8?text=Requirement+Analyzer+Bento+Grid" alt="Analyzer" />` | `<img src="https://via.placeholder.com/600x350/020617/38bdf8?text=Interactive+Recharts+Dashboard" alt="Dashboard" />` |

| Model Registry | Activity Audit Logs |
|:---:|:---:|
| `<img src="https://via.placeholder.com/600x350/020617/38bdf8?text=Model+Throughput+Charts" alt="Models" />` | `<img src="https://via.placeholder.com/600x350/020617/38bdf8?text=System+Event+Timeline" alt="Activity" />` |

---

## 🏗️ Architecture & Stack

DevPilot AI is engineered for scalability and performance, utilizing the latest stable web technologies:

* **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Charts**: [Recharts](https://recharts.org/)
* **AI Integration**: [@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai) (Gemini SDK)
* **Markdown**: [React Markdown](https://github.com/remarkjs/react-markdown)

---

## 📁 Folder Structure

```text
devpilot-ai/
├── src/
│   ├── app/
│   │   ├── api/analyze/      # Next.js Serverless API Route for Gemini
│   │   ├── dashboard/        # Main Dashboard Layout & Routing
│   │   │   ├── activity/     # Audit Event Logs Page
│   │   │   ├── models/       # AI Model Registry & Charts Page
│   │   │   ├── projects/     # Saved Workspace Projects Page
│   │   │   └── workflows/    # Automated Pipelines Page
│   │   ├── globals.css       # Tailwind CSS & Glassmorphism Tokens
│   │   └── layout.tsx        # Root layout & SEO Metadata
│   ├── components/
│   │   ├── dashboard/        # Complex Dashboard Widgets & Analyzers
│   │   ├── ui/               # Reusable primitive UI components
│   │   ├── navbar.tsx        # Top App Bar
│   │   └── sidebar.tsx       # Desktop Drawer / Mobile Bottom Nav
│   └── lib/                  # Utility functions
├── .env.local                # Environment variables
├── next.config.ts            # Next.js Configuration
└── tailwind.config.ts        # Theme tokens and custom animations
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
* **Node.js** (v18.x or newer)
* **npm** or **yarn** or **pnpm**
* A valid **Google Gemini API Key** (Get one at [Google AI Studio](https://aistudio.google.com/))

### 1. Clone the repository

```bash
git clone https://github.com/harsh-pahadia/devpilot-ai.git
cd devpilot-ai
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Setup Environment Variables

Create a `.env.local` file in the root directory and add your Gemini API Key:

```bash
# .env.local
GEMINI_API_KEY="your_google_gemini_api_key_here"
```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The application will hot-reload as you make edits!

---

## ☁️ Deployment to Vercel

DevPilot AI is hyper-optimized for deployment on Vercel.

1. Push your code to your GitHub repository.
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Open the **Environment Variables** panel and add your `GEMINI_API_KEY`.
5. Click **Deploy**.

Vercel will automatically detect the Next.js framework, build your application, and deploy it to a global edge network in seconds.

---

## 🗺️ Future Roadmap

- [ ] **Database Migration**: Swap the `localStorage` implementation for a scalable Postgres database using Prisma or Supabase.
- [ ] **Authentication**: Integrate Clerk or NextAuth for multi-tenant team workspaces and RBAC (Role-Based Access Control).
- [ ] **AI Streaming**: Transition from standard API polling to HTTP Streaming using the Vercel AI SDK for real-time typewriter responses.
- [ ] **Stripe Integration**: Add a billing portal for premium model access.

---

## 🤝 Contributing

Contributions, issues, and feature requests are always welcome! 
Feel free to check the [issues page](https://github.com/harsh-pahadia/devpilot-ai/issues) if you want to contribute.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">
  <br />
  <p>Built with ❤️ by the DevPilot Team.</p>
</div>
