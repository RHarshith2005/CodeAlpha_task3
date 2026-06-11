# 🚀 FlowSpace — AI-Powered Collaborative Project Management Tool
### with Voice Task Creation & Soft Glassmorphism UI

FlowSpace is a premium, full-stack collaborative project management application inspired by Apple's soft glassmorphism design language. Built with **React, TypeScript, Node.js, Socket.io, and Claude API (Anthropic)**, FlowSpace gamifies productivity with an XP system, integrates native browser voice commands to automatically generate structured tasks, and features real-time presence indicators.

---

## 🎨 Premium Design System

Inspired by state-of-the-art modern aesthetics, FlowSpace moves away from flat dashboards into a dimensional, responsive, and beautiful workspace.

- **Warm Base Background**: `#F5F4F2`
- **Frosted Glass Cards**: Sleek backdrop-blur panels with thin semi-transparent borders.
- **Ambient Floating Orbs**: Smoothly animated background/greeting orbs that float and pulse dynamically.
- **Vibe-Based Task Statuses**: Custom task borders that reflect the energy and urgency of the task:
  - 🔥 **On Fire** — Red glow border
  - ✨ **Vibing** — Purple glow border
  - 😎 **Chill** — Green border
  - 🚫 **Blocked** — Red dashed border
- **Micro-animations**: Staggered card fade-ins, spring-based Kanban drag-and-drops, and expandable drawers.

---

## 🚀 Key Features

1. **🎙️ Voice Task Creation**: Tap the floating mic button to create tasks using natural speech (e.g., *"remind Harshith to fix the login bug by Friday"*). The Web Speech API captures your audio, and the Claude API parses it into a structured task with assignee, due date, and priority.
2. **✨ AI Task Decomposer**: Break down massive features into structured subtasks with a single click. Claude parses your title & description to generate a checklist of 3-6 actionable next steps.
3. **🎮 XP & Leveling Gamification**: Every completed task awards XP (+10 normally, +25 for urgent tasks). Level up across thresholds (Newcomer → Focused Builder → Flow Master → Team Legend → MVP) and watch your progress bar grow.
4. **⚡ Real-Time Presence & Synced Kanban**: Built on Socket.io. See live user join/leave toast notifications and drag-and-drop task movements across boards instantly.
5. **🔔 Notifications Panel**: Stay updated on task assignments, comments, mentions, and project activities.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 + Vite + TypeScript
- **Styling**: Vanilla CSS + custom glassmorphism stylesheet + Tailwind CSS
- **Drag & Drop**: `@hello-pangea/dnd`
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Real-Time Client**: Socket.io-client
- **Icons**: Lucide React

### Backend
- **Framework**: Node.js + Express + TypeScript + ES Modules (`type: "module"`)
- **Database**: MongoDB + Mongoose
- **Real-Time Server**: Socket.io
- **AI SDK**: `@anthropic-ai/sdk` (Claude API integration with fallback mocks)
- **Authentication**: JWT (Access + Refresh Tokens) + bcrypt

---

## 📂 Project Structure

```
flowspace/
├── client/                          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                  # Reusable components
│   │   │   ├── layout/              # Sidebar, Topbar, AppShell
│   │   │   ├── board/               # KanbanBoard, KanbanColumn, TaskCard
│   │   │   ├── task/                # TaskDrawer (AI Decomposer & Comments)
│   │   │   ├── voice/               # VoiceButton, VoiceModal
│   │   │   └── notifications/       # Notifications Panel
│   │   ├── pages/                   # Landing, Auth, Dashboard, Board, Settings
│   │   ├── hooks/                   # useVoice (Speech API), useSocket, useAuth
│   │   ├── store/                   # Zustand stores (authStore, boardStore)
│   │   └── styles/                  # globals.css (orb animations & glassmorphism)
│   └── index.html
│
└── server/                          # Express backend
    ├── src/
    │   ├── models/                  # User, Project, Task, Comment, Notification
    │   ├── routes/                  # REST API Endpoints (auth, projects, tasks, ai)
    │   ├── socket/                  # Socket.io connection handlers
    │   └── services/                # claudeService.ts (Anthropic API parser)
    └── .env
```

---

## ⚙️ Environment Configuration

Make sure to create `.env` files in both the `client` and `server` directories.

### Server Env (`server/.env`)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/flowspace
JWT_SECRET=your-super-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
ANTHROPIC_API_KEY=sk-ant-your-key-here
CLIENT_URL=http://localhost:5173
```

### Client Env (`client/.env`)
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## 🏃 Local Setup & Installation

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (running locally on port `27017`)

### 2. Install Dependencies
Run npm install from the root folder. Npm will automatically configure packages for both client and server workspaces:
```bash
npm install
```

### 3. Run Development Servers
Start both the React client and the Express server concurrently:
```bash
npm run dev
```
- Frontend starts at: [http://localhost:5173](http://localhost:5173)
- Backend API starts at: [http://localhost:5000](http://localhost:5000)

### 4. Build for Production
To build both workspaces:
```bash
npm run build
```

---

## 🏆 Gamification Levels
- **Newcomer**: 0 XP
- **Focused Builder**: 100 XP
- **Flow Master**: 250 XP
- **Team Legend**: 500 XP
- **MVP**: 1000+ XP

*Keep shipping, gain XP, and stay in flow!* 🚀
