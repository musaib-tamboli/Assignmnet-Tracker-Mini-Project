# 📚 Assignment Tracker

> A modern and responsive Assignment Tracker built using **React.js**, **Vite**, **Bootstrap 5**, and **JSON Server**. This project was developed as a **Mini Project** during a **5-Day React.js Training Program**.

---

## 📖 Overview

The **Assignment Tracker** helps students organize and manage their assignments efficiently. Users can add assignments with different priority levels, set deadlines, and delete completed tasks. The application also includes **Dark Mode** support and uses **JSON Server (`db.json`)** as a mock backend for storing assignment data.

---

## ✨ Features

- 📝 Add new assignments
- 📚 Enter assignment title and subject
- 📅 Set assignment deadline
- 🚩 Assign priority levels:
  - 🔴 High
  - 🟡 Medium
  - 🟢 Low
- 🗑️ Delete assignments
- 🌙 Toggle between Light Mode and Dark Mode
- 💾 Store data using **JSON Server (`db.json`)**
- 🔄 Dynamic UI updates without page refresh
- 📱 Fully Responsive Design

---

## 🛠️ Tech Stack

- ⚛️ React.js
- ⚡ Vite
- 🛣️ React Router DOM
- 🎨 Bootstrap 5
- 📦 JSON Server
- 🗄️ db.json
- 💻 JavaScript (ES6+)
- 🌐 HTML5
- 🎨 CSS3

---

## 🧭 Application Pages

### 🏠 Home (`/`)
- Landing page of the application
- Introduction to the Assignment Tracker
- Easy navigation to other pages

### 📋 Assignments (`/assignments`)
- Add new assignments
- View all assignments
- Set priority (High, Medium, Low)
- Set deadlines
- Delete assignments

### ℹ️ About (`/about`)
- Project overview
- Technologies used
- Purpose of the application

---

## 📂 Project Structure

```text
Assignment-Tracker/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Assignments.jsx
│   │   └── About.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── db.json
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-github-username/Assignment-Tracker.git
```

### 2️⃣ Navigate to the Project Folder

```bash
cd Assignment-Tracker
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start JSON Server

```bash
npx json-server --watch db.json --port 3000
```

### 5️⃣ Start the React Application

```bash
npm run dev
```

---

## 🌐 Local URLs

- **React App:** http://localhost:5173
- **JSON Server:** http://localhost:3000

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Fetch all assignments |
| POST | `/tasks` | Add a new assignment |
| DELETE | `/tasks/:id` | Delete an assignment |

---

## Live Demo 
https://assignmnet-tracker-mini-project-musaib.vercel.app/

---

## 🎯 Learning Outcomes

This project helped me gain hands-on experience with:

- React Functional Components
- JSX
- React Hooks (`useState`, `useEffect`)
- React Router DOM
- CRUD Operations
- REST API Integration
- JSON Server
- Bootstrap 5
- Responsive Web Design
- Component-Based Architecture
- State Management
- Dark Mode Implementation

---

## 🚀 Future Enhancements

- ✏️ Edit Assignments
- ✅ Mark Assignments as Completed
- 🔍 Search Assignments
- 🎯 Filter by Priority
- 📅 Sort by Deadline
- 🔔 Deadline Reminder Notifications
- 📆 Calendar View
- 🔐 User Authentication
- ☁️ Database Integration (MongoDB / MySQL)
- 🌐 Backend using Spring Boot or Node.js

---

## 🎓 Academic Information

- **Project Title:** Assignment Tracker
- **Project Type:** Mini Project
- **Training Program:** 5-Day React.js Training
- **Frontend:** React.js + Vite
- **Mock Backend:** JSON Server (`db.json`)
- **Purpose:** To learn and implement React.js fundamentals by developing a responsive assignment management application.

---

## 👨‍💻 Author

**Musaib Tamboli**

- GitHub: https://github.com/musaib-tamboli

---

## 📄 License

This project was developed for **educational and learning purposes** as part of a **5-Day React.js Training Program**.

---

## ⭐ Support

If you found this project helpful, please consider giving it a **⭐ Star** on GitHub.

Thank you for visiting this repository!