# 🎮 Discord Clone — Real-Time Gaming Chat App

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=28&pause=1000&color=7C5CFF&center=true&vCenter=true&width=900&lines=Real-Time+Discord-Style+Messaging+App;React+%2B+Express+%2B+Socket.io+%2B+MongoDB;Gaming+UI+%7C+JWT+Auth+%7C+Live+Channels" alt="Typing SVG" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ReactJS-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/ExpressJS-Backend-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/Socket.io-Realtime-010101?style=for-the-badge&logo=socketdotio&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Pure_CSS-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
</p>

<p align="center">
  <b>A simplified Discord clone built to practice modern full-stack development, real-time communication, authentication, and database-driven chat systems.</b>
</p>

---

## 📌 Project Overview

**Discord Clone** is a full-stack real-time messaging application where users can create accounts, log in securely, join different chat channels, and exchange messages instantly.

The project focuses on the core engineering concepts behind modern messaging platforms:

- secure authentication
- protected frontend routes
- REST API communication
- MongoDB data persistence
- Socket.io real-time messaging
- channel-based socket rooms
- responsive gaming-style interface

This is not intended to be a full production Discord replacement. It is a clean educational implementation of the core idea behind real-time chat systems.

---

## ✨ Main Features

### 🔐 Authentication System

- User registration with username, email, and password
- Secure password hashing using **bcryptjs**
- JWT-based login system
- Protected chat page
- Token stored in `localStorage`
- Automatic user loading with `/api/auth/me`

### 💬 Real-Time Chat

- Live messaging using **Socket.io**
- Channel-based Socket.io rooms
- Messages appear instantly for users in the same channel
- Messages are saved in MongoDB
- Messages remain available after refresh

### 📡 Chat Channels

Default channels are created automatically:

- `# general`
- `# gaming`
- `# study`
- `# random`

Each channel has its own message history and real-time room.

### 🎨 Gaming Interface

- Discord-inspired layout
- Animated particle background
- Glowing cyber-style UI
- Responsive sidebar
- Message bubbles
- User dock
- Media player UI
- Mobile-friendly layout
- Pure CSS only — no Bootstrap, Tailwind, or UI libraries

---

## 🧠 Why I Built This

This project was built as a practical full-stack training task to understand how real-time applications work behind the scenes.

The main goal was not only to make a chat interface, but to understand how the frontend, backend, database, and Socket.io layer communicate together in a real application.

Through this project, I practiced:

- building REST APIs with Express
- connecting React to a backend using Axios
- managing authentication with JWT
- working with MongoDB and Mongoose
- using Socket.io for live updates
- structuring a full-stack project
- designing a polished frontend using pure CSS

---

## 🛠️ Tech Stack

<table>
  <tr>
    <th>Layer</th>
    <th>Technology</th>
    <th>Purpose</th>
  </tr>
  <tr>
    <td>Frontend</td>
    <td>ReactJS + Vite</td>
    <td>Building the user interface</td>
  </tr>
  <tr>
    <td>Routing</td>
    <td>React Router DOM</td>
    <td>Page navigation and protected routes</td>
  </tr>
  <tr>
    <td>API Client</td>
    <td>Axios</td>
    <td>HTTP requests between frontend and backend</td>
  </tr>
  <tr>
    <td>Backend</td>
    <td>ExpressJS</td>
    <td>REST API and server logic</td>
  </tr>
  <tr>
    <td>Realtime</td>
    <td>Socket.io</td>
    <td>Live message broadcasting</td>
  </tr>
  <tr>
    <td>Database</td>
    <td>MongoDB + Mongoose</td>
    <td>Saving users, channels, and messages</td>
  </tr>
  <tr>
    <td>Authentication</td>
    <td>JWT + bcryptjs</td>
    <td>Secure login and password hashing</td>
  </tr>
  <tr>
    <td>Styling</td>
    <td>Pure CSS</td>
    <td>Gaming UI, animations, and responsiveness</td>
  </tr>
  <tr>
    <td>Database Runtime</td>
    <td>Docker</td>
    <td>Running MongoDB locally without manual installation</td>
  </tr>
</table>

---

## 🧩 System Architecture

```txt
User Browser
   │
   │ ReactJS + Axios + Socket.io Client
   ▼
Frontend Client
   │
   ├── REST API Requests ───────────────► ExpressJS API
   │                                      │
   │                                      ├── Auth Routes
   │                                      ├── Channel Routes
   │                                      └── Message Routes
   │
   ├── Socket Events ───────────────────► Socket.io Server
   │                                      │
   │                                      └── Channel Rooms
   │
   ▼                                      ▼
MongoDB Database ◄────────────────── Mongoose Models
```

---

## 🔄 Real-Time Flow

```txt
1. User logs in
2. User opens the chat page
3. Frontend loads channels using Axios
4. User joins a selected channel
5. Socket.io joins the matching room
6. User sends a message
7. Backend saves the message in MongoDB
8. Socket.io broadcasts the saved message to users in the same room
9. Other users receive the message instantly
```

---

## 📁 Project Structure

```txt
discord-clone
│
├── client
│   ├── public
│   ├── src
│   │   ├── api
│   │   │   └── axios.js
│   │   ├── components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── MessageList.jsx
│   │   │   ├── MessageInput.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── MediaPlayer.jsx
│   │   │   └── ParticlesBackground.jsx
│   │   ├── context
│   │   │   └── AuthContext.jsx
│   │   ├── pages
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Chat.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   └── package.json
│
├── server
│   ├── config
│   │   └── db.js
│   ├── controllers
│   │   ├── authController.js
│   │   ├── channelController.js
│   │   └── messageController.js
│   ├── middleware
│   │   └── authMiddleware.js
│   ├── models
│   │   ├── User.js
│   │   ├── Channel.js
│   │   └── Message.js
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── channelRoutes.js
│   │   └── messageRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/islamyasin07/discord-clone.git
cd discord-clone
```

---

## 🐳 Run MongoDB with Docker

Start MongoDB using Docker:

```bash
docker run -d --name discord-mongo -p 27017:27017 -v discord_mongo_data:/data/db mongo:7
```

If the container already exists:

```bash
docker start discord-mongo
```

Check if MongoDB is running:

```bash
docker ps
```

---

## ⚙️ Backend Setup

Go to the server folder:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/discord_clone
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:5173
```

Run the backend:

```bash
npm run dev
```

Backend runs at:

```txt
http://localhost:5000
```

Health check:

```txt
http://localhost:5000/api/health
```

---

## 🎨 Frontend Setup

Open a second terminal:

```bash
cd client
```

Install frontend dependencies:

```bash
npm install
```

Run the frontend:

```bash
npm run dev
```

Frontend runs at:

```txt
http://localhost:5173
```

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create a new user account |
| POST | `/api/auth/login` | Log in and receive a JWT token |
| GET | `/api/auth/me` | Get the current authenticated user |

### Channels

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/channels` | Get all chat channels |
| POST | `/api/channels` | Create a new channel |

### Messages

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/messages/:channelId` | Get messages for a specific channel |
| POST | `/api/messages` | Save a new message |

---

## 📡 Socket.io Events

| Event | Direction | Description |
|---|---|---|
| `join_channel` | Client → Server | User joins a channel room |
| `leave_channel` | Client → Server | User leaves a channel room |
| `broadcast_message` | Client → Server | Broadcasts a saved message to the room |
| `receive_message` | Server → Client | Sends the live message to users in the room |

---

## 🧪 How to Test the Project

### Test Authentication

1. Open the frontend app.
2. Create a new account.
3. Log out.
4. Log in again using the same email and password.

### Test Channels

1. Open the chat page.
2. Switch between `general`, `gaming`, `study`, and `random`.
3. Confirm that each channel has its own message history.

### Test Real-Time Chat

1. Open the app in two browser windows.
2. Log in with two different accounts.
3. Join the same channel in both windows.
4. Send a message from the first window.
5. Confirm it appears instantly in the second window without refresh.

### Test Database Persistence

1. Send a message.
2. Refresh the page.
3. The message should still appear.

---

## 🖼️ Screenshots

Add your screenshots here after running the project:

```md
![Login Page](./screenshots/login.png)
![Chat Page](./screenshots/chat.png)
![Realtime Test](./screenshots/realtime-test.png)
```

Recommended screenshots:

- Login page
- Register page
- Chat dashboard
- Two browser windows showing real-time messaging
- Backend terminal showing Socket.io logs
- Docker MongoDB container running

---

## ✅ Requirements Checklist

| Requirement | Status |
|---|---|
| Create account | ✅ Implemented |
| Log in | ✅ Implemented |
| Protected chat page | ✅ Implemented |
| Join different chat channels | ✅ Implemented |
| Send messages | ✅ Implemented |
| Receive messages in real time | ✅ Implemented |
| Store messages in MongoDB | ✅ Implemented |
| Simple user-friendly interface | ✅ Implemented |
| ReactJS frontend | ✅ Implemented |
| ExpressJS backend | ✅ Implemented |
| Axios API communication | ✅ Implemented |
| Socket.io realtime communication | ✅ Implemented |
| MongoDB database | ✅ Implemented |
| Pure CSS styling | ✅ Implemented |

---

## 🧑‍💻 Student Notes

This project helped me understand how full-stack applications are connected from end to end. The most important part was learning how REST APIs and Socket.io can work together: REST is used to save and fetch data, while Socket.io is used to broadcast live updates.

I also practiced organizing a project into frontend and backend folders, using controllers and routes in Express, creating reusable React components, and designing a responsive interface with pure CSS.

---

## 🔮 Future Improvements

Possible features to add later:

- Private direct messages
- Image and file uploads
- User profile pictures
- Online users list
- Typing indicator
- Message reactions
- Message editing and deletion
- Admin channel management
- Voice channel prototype
- Dark/light theme toggle
- Deployment using Render, Railway, or AWS

---

## 👨‍💻 Author

**Islam Yasin**

<p>
  <a href="https://github.com/islamyasin07">
    <img src="https://img.shields.io/badge/GitHub-islamyasin07-181717?style=for-the-badge&logo=github" />
  </a>
</p>

---

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:7C5CFF,100:00E5FF&height=120&section=footer" />
</p>

