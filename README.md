# PS-2 Project

Welcome to the PS-2 Project repository! This project consists of two main components:
1. **Frontend (Rydex)**: A Next.js application.
2. **Backend (SocketServer)**: A Node.js socket server utilizing Socket.io and MongoDB.

## Repository Structure

- `/rydex`: The Next.js frontend application.
- `/socketServer`: The Node.js and Socket.io backend server.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- MongoDB URI for the backend database

### Running the Backend

Navigate to the `socketServer` directory:
```bash
cd socketServer
npm install
npm start
```
Make sure to create a `.env` file in the `socketServer` directory with the necessary environment variables (`MONGODB_URL`, `PORT`, `NEXT_BASE_URL`).

### Running the Frontend

Navigate to the `rydex` directory:
```bash
cd rydex
npm install
npm run dev
```

The frontend will be available at [http://localhost:3000](http://localhost:3000).
