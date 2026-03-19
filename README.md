# 🚀 EmmyTask Pro — Task Management System

[cite_start]**EmmyTask Pro** is a professional-grade, full-stack application designed to provide users with a secure and efficient way to manage personal productivity[cite: 1, 2]. [cite_start]Built to fulfill the **Software Engineering Assessment** requirements for Track A (Full-Stack), this system features a robust Node.js backend and a responsive React frontend[cite: 3, 6, 7, 29, 31].

---

## ✨ Features

### [cite_start]1. Secure Authentication [cite: 10, 11]
* [cite_start]**JWT Security**: Implements short-lived **Access Tokens** and long-lived **Refresh Tokens** for secure session persistence[cite: 12, 14, 15, 35].
* [cite_start]**Password Protection**: All user passwords are encrypted using **Bcrypt** before storage in the database[cite: 16].
* [cite_start]**Protected Routes**: Ensuring task data is only accessible to the authenticated owner[cite: 20].

### [cite_start]2. Task Management (CRUD) [cite: 19, 40]
* [cite_start]**Full Lifecycle**: Users can **Create, View, Edit, and Delete** tasks seamlessly[cite: 2, 41].
* [cite_start]**Toggle Status**: Instantly mark tasks as "OPEN" or "DONE"[cite: 25, 41].
* [cite_start]**Real-time Feedback**: Integrated **Toast notifications** provide instant success or error messages for all operations[cite: 42, 59].

### [cite_start]3. Advanced Dashboard [cite: 36]
* [cite_start]**Search & Filter**: Find tasks by title or filter them by status (Open/Done)[cite: 22, 38].
* [cite_start]**Pagination**: Server-side pagination ensures the app remains performant even with large datasets[cite: 21, 52].
* [cite_start]**Responsive Design**: A formal corporate presentation pattern optimized for both Desktop and Mobile screens[cite: 31, 39].

---

## 🛠 Tech Stack

| Layer          | Technology                                   |
| :------------- | :------------------------------------------- |
| **Frontend** | [cite_start]React + Vite + TypeScript [cite: 27, 29, 31] |
| **Styling** | Tailwind CSS v4 (Corporate Design)           |
| **Backend** | [cite_start]Node.js + Express + TypeScript [cite: 7, 9, 27] |
| **Database** | [cite_start]SQL Database with **Prisma ORM** [cite: 9, 28] |
| **Auth** | [cite_start]JWT (JSON Web Tokens) & Bcrypt [cite: 12, 16] |

---

## 📸 System Screenshots

### 🔑 Login Page
> **Corporate View**: Featuring a split-screen design with a professional indigo branding section and a clean, responsive login form.
>
> ![login page](https://github.com/user-attachments/assets/17176211-a141-416a-bc53-5134945d06a7)




### 📊 Task Dashboard
> **Functional Overview**: Displays the task queue, search bar, status filter, and the "Create New Task" sticky sidebar.
>
> ![dashboard](https://github.com/user-attachments/assets/f351997f-1b88-4f66-9f61-94b771a730ee)




---

## [cite_start]📡 API Documentation [cite: 18, 24]

### 🔐 Authentication Endpoints
| Method | Endpoint          | Description                                  |
| :----- | :---------------- | :------------------------------------------- |
| `POST` | `/auth/register`  | [cite_start]Register a new user account [cite: 11, 18]   |
| `POST` | `/auth/login`     | [cite_start]Authenticate user & return JWT [cite: 11, 18]|
| `POST` | `/auth/refresh`   | [cite_start]Refresh an expired Access Token [cite: 15, 18]|
| `POST` | `/auth/logout`    | [cite_start]Invalidate the current session [cite: 11, 18] |

### 📝 Task Endpoints
| Method  | Endpoint      | Description                                           |
| :------ | :------------ | :---------------------------------------------------- |
| `GET`   | `/tasks`      | [cite_start]Get all tasks (Search/Filter/Paginate) [cite: 21, 24] |
| `POST`  | `/tasks`      | [cite_start]Create a new task [cite: 24, 41]                      |
| `PATCH` | `/tasks/:id`  | [cite_start]Update task details or status [cite: 24, 25, 41]      |
| `DELETE`| `/tasks/:id`  | [cite_start]Remove a task permanently [cite: 24, 41]              |

---

## 🚀 Getting Started

### 1. Backend Setup
```bash
cd task-manager-backend
npm install
# Configure your .env with DATABASE_URL and JWT_SECRET
npx prisma migrate dev
npm run dev
2. Frontend SetupBashcd task-manager-frontend
npm install
npm run dev
✅ Assessment Requirements Summary
✅ Backend: Node.js API with JWT, Prisma ORM, and Pagination.
✅ Frontend: Responsive React Dashboard with full CRUD & Search.
✅ Architecture: Clear separation of concerns and type-safety with TypeScript.
Developed by Roni 
