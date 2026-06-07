# 🚀 Saytica Eval Console

A lightweight full-stack **AI Model Evaluation & Task Management Dashboard** built for Saytica take-home assignment.

Built with **Next.js (App Router), TypeScript, Tailwind CSS, and ShadCN UI**, focusing on clean architecture, data handling, and UI/UX decisions.

---

# 🌐 Live Demo

https://saytica-eval-console.vercel.app/

---

# 📌 Project Overview

This project contains **two main modules**:

---

## 1️⃣ Model Leaderboard

A sortable and searchable dashboard that displays AI model performance.

### Features:
- Displays AI models with:
  - Accuracy
  - Latency (ms)
  - Cost per 1k requests
- Sorting options:
  - Accuracy (desc)
  - Latency (asc)
  - Cost (asc)
- Search by model name
- Filter by provider
- Handles missing / inconsistent data (null-safe UI)

---

## 2️⃣ Task Board

A role-based task management system with two views:

### 👨‍💻 Annotator View
- Shows only assigned tasks
- Updates task status:
  - pending → in_progress → done
- Status updates via API

### 🧑‍💼 Client View
- Read-only dashboard
- Shows project-level summary:
  - Total tasks
  - Pending / In Progress / Done counts
  - Completion percentage

---

# 🧠 Key Technical Decisions

### ✅ Next.js API Routes (No Express)
Used built-in API routes to keep the project lightweight and avoid unnecessary backend complexity.

---

### ✅ Data Normalization
Handled inconsistent JSON data:
- Trimmed strings
- Normalized casing
- Default values for null/empty fields (N/A fallback)

---

### ✅ In-Memory Updates
Task updates are handled in-memory for simplicity (no database required for this scope).

---

### ✅ Minimal State Management
Used React hooks only:
- useState
- useEffect
- useMemo

No external state library needed.

---

# 🏗 Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- ShadCN UI
- REST API (Next.js Route Handlers)

---

# 📁 Project Structure
```bash
src/
├── app/
│ ├── api/
│ │ ├── models/
│ │ ├── tasks/
│ │ └── tasks/[id]/
│ │
│ ├── leaderboard/
│ ├── task-board/
│ └── page.tsx
│
├── data/
│ ├── models.json
│ └── tasks.json
│
├── components/
├── types/
```
---
# API Endpoints

### GET MODELS
```bash
GET /api/models 
```
### GET Task
```bash
GET /api/tasks 
```
### PATCH Task Status
```bash
PATCH /api/tasks/:id
```
 ### Request Body
```bash
{
  "status": "pending | in_progress | done"
 }
```

# Core Features Summary

## 📊 Model Leaderboard
- Search functionality
- Sorting by multiple metrics
- Provider filtering
- Clean handling of missing values
- Responsive table UI
## 📋 Task Board
- Role-based UI (Annotator / Client)
- Task status management system
- Real-time UI update after API call
- Client-side analytics dashboard

## ⚖️ Trade-offs
- ❌ No database (simplified for take-home scope)
- ❌ No authentication system (role simulated in UI)
- ❌ In-memory updates instead of persistent storage
- ✅ Focus on UI/UX quality and architecture clarity
- ✅ Fast development within strict time limit (24h)

# 🚀 Deployment Guide
### Steps:
1. Push repository to GitHub
2. Import project into Vercel
3. Click Deploy
4. No additional configuration required
