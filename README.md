# 🚀 InternTrack

> **Your internship job hunt — tracked, analyzed, and conquered.**

InternTrack is a full-stack React application that helps students manage their internship applications with an AI-powered resume analyzer built in.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Sign up / log in with Firebase Auth |
| 📌 Application Tracker | Add, edit, delete, filter, and search applications |
| 🤖 AI Resume Analyzer | Compare resume vs job description using Claude AI |
| 📊 Dashboard | Stats: total, interviewing, offers, rejections, avg score |
| 🔒 Protected Routes | All app data is private per user |
| 📱 Responsive UI | Works on mobile and desktop |

---

## 🛠 Tech Stack

- **React 18** — Functional components, hooks, lazy loading
- **Vite** — Dev server + build tool
- **Tailwind CSS** — Utility-first styling
- **React Router v6** — Client-side routing with protected routes
- **Firebase**
  - Auth — Email/password authentication
  - Firestore — Per-user application data (CRUD)
  - Storage — Ready for resume file uploads
- **Anthropic API (Claude)** — AI resume analysis directly from the browser

---

## 🏗 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx       # Sidebar + navigation shell
│   ├── StatusBadge.jsx  # Color-coded status pill
│   ├── StatCard.jsx     # Dashboard metric card
│   ├── ConfirmModal.jsx # Delete confirmation dialog
│   └── LoadingScreen.jsx
├── pages/               # Route-level page components
│   ├── LoginPage.jsx    # Sign up / log in
│   ├── DashboardPage.jsx
│   ├── ApplicationsPage.jsx
│   ├── ApplicationFormPage.jsx  # Add + Edit
│   └── AnalyzerPage.jsx         # AI resume analysis
├── context/             # Global state (Context API)
│   ├── AuthContext.jsx
│   └── ApplicationsContext.jsx
├── hooks/               # Custom hooks
│   ├── useApplicationsData.js   # Fetch on mount
│   └── useDashboardStats.js     # useMemo-powered stats
├── services/            # Firebase + API abstractions
│   ├── firebase.js
│   ├── authService.js
│   ├── applicationService.js
│   └── analyzerService.js
├── App.jsx              # Routes + lazy loading
├── main.jsx
└── index.css            # Tailwind + design tokens
```

---

## ⚙️ Setup Instructions

### 1. Clone and install

```bash
git clone <your-repo-url>
cd interntrack
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env` with:

**Firebase** — Get from [Firebase Console](https://console.firebase.google.com) → Project Settings → Your Apps:
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

**Anthropic** — Get from [console.anthropic.com](https://console.anthropic.com):
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Firebase setup

In the Firebase Console:
1. Enable **Authentication** → Email/Password
2. Create a **Firestore** database (start in test mode, then secure)
3. Add this Firestore security rule:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /applications/{docId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### 4. Run

```bash
npm run dev
```

Open `http://localhost:5173`

### 5. Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Add all `VITE_*` environment variables in the Vercel dashboard.

---

## 🎯 React Concepts Demonstrated

| Concept | Where |
|---|---|
| Functional Components | Every component |
| Props & composition | `StatCard`, `StatusBadge`, `ConfirmModal` |
| `useState` | Forms, filters, loading states |
| `useEffect` | Auth listener, fetch on mount |
| `useReducer` | `ApplicationsContext` (complex state) |
| `useContext` | `useAuth()`, `useApplications()` |
| `useMemo` | `useDashboardStats`, filtered lists |
| `useCallback` | Form handlers, async actions |
| `useRef` | File input, modal focus |
| Lifting state up | App data in context, passed down |
| Controlled components | All form inputs |
| Conditional rendering | Loading, empty, error states |
| Lists & keys | Application table rows, keyword chips |
| Context API | Auth + Applications global state |
| React Router | Protected routes, nested routes |
| Lazy loading | All pages via `React.lazy` + `Suspense` |

---

## 👨‍💻 Author

Built for the **Building Web Applications with React** end-term project — Batch 2029.
