# Discord Clone - Real-Time Messaging App

A simplified Discord-style real-time messaging application built with ReactJS, ExpressJS, Socket.io, MongoDB, Axios, and Pure CSS.

The project allows users to create accounts, log in securely, join different chat channels, and send or receive messages in real time. It was developed as a full-stack practice project to understand authentication, REST APIs, database persistence, and real-time communication in modern web applications.

---

## Features

### Authentication
- User registration with username, email, and password.
- Secure password hashing using bcrypt.
- JWT-based login authentication.
- Protected chat route for authenticated users only.
- Token-based session handling using localStorage.

### Chat Channels
- Multiple default channels:
  - general
  - gaming
  - study
  - random
- Users can switch between channels.
- Each channel displays its own message history.
- Active channel is visually highlighted.

### Real-Time Messaging
- Real-time communication using Socket.io.
- Users inside the same channel receive messages instantly.
- Socket.io rooms are used to separate messages by channel.
- Messages are saved in MongoDB and loaded again after refresh.
- REST API is used for message persistence, while Socket.io broadcasts messages live.

### Frontend Interface
- Responsive Discord-inspired layout.
- Gaming-style background with particles and glow effects.
- Channel sidebar.
- Chat window with message bubbles.
- Message input area.
- User status panel.
- Built-in media player UI.
- Pure CSS styling without Bootstrap, Tailwind, or external UI frameworks.

---

## Tech Stack

### Frontend
- ReactJS
- React Router DOM
- Axios
- Socket.io Client
- Pure CSS

### Backend
- Node.js
- ExpressJS
- Socket.io
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS
- dotenv

### Development Tools
- Vite
- Nodemon
- Docker for MongoDB
- Git and GitHub

---

## Project Structure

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