# OmniSupport AI - Enterprise Agent Support Platform

OmniSupport AI is a modern, enterprise-grade VPN Support and Live Chat Dashboard built to provide a seamless agent experience. Featuring real-time ticket management, intelligent AI assistance, customer chat history, and dynamic live activity tracking.

## 🚀 Features

- **Dynamic Agent Dashboard**: Monitor live system status, workload trends, and agent performance via interactive Recharts.
- **Live Chat Integration**: Accept, decline, or resolve live customer chats in real-time. Features a mock AI assistant generating automatic context-aware responses.
- **Intelligent Ticketing System**: Fully interactive ticket board (Kanban style). Track tickets by priority, status, and tags with dynamic queue status analytics.
- **AI Analytics & Audit**: View comprehensive SLA performance, AI suggestion acceptance rates, and human-in-the-loop audit logs.
- **Light & Dark Mode**: A flawless, class-based dynamic theme integration leveraging Tailwind CSS v4 to support both Light and Dark mode preferences globally across the platform.

## 🛠 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Themes**: `next-themes`

## 🏗 Architecture & Use Cases

OmniSupport AI is designed with an intuitive side-navigation layout providing quick access to:
1. **Dashboard** (`/dashboard`): High-level system overview, workload distribution, and KPIs.
2. **Live Chats** (`/chat`): Real-time chat interface for interacting with VPN subscribers facing connection drops or routing issues.
3. **Live Chat History** (`/history/live-chat`): Review previous customer interactions.
4. **AI-Agent History** (`/history/ai-agent`): Audit trail of autonomous actions taken by the AI.
5. **Tickets** (`/tickets`): Core issue management system.

**Supported Use Cases:**
- Customer Service Representatives resolving technical VPN anomalies.
- Technical Support Teams managing escalated routing issues.
- Admin/Managers monitoring Agent KPIs and SLA breaches.

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/balavardhanthota/OmniSupport-AI.git
   ```
2. Navigate into the project directory:
   ```bash
   cd OmniSupport-AI
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
Run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 📄 License
This project is proprietary and confidential.
