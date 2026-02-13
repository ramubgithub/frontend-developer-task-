# Frontend Developer Task

A full-stack **MERN (MongoDB, Express, React, Node.js)** application featuring user authentication and a task dashboard. This project demonstrates user registration, login, protected routes, and basic CRUD operations for tasks.

---

## Project Structure

Frontend-Developer-Task/
├── backend/
│   ├── src/
│   │   ├── config/db.js                   # MongoDB connection setup
│   │   ├── models/User.js                 # User schema
│   │   ├── models/Task.js                 # Task schema
│   │   ├── routes/auth.routes.js          # Auth routes (login, register)
│   │   ├── routes/user.routes.js          # User-related routes
│   │   ├── routes/task.routes.js          # Task-related routes
│   │   ├── middleware/auth.middleware.js # Middleware for authentication
│   │   └── app.js                         # Express app setup
│   ├── server.js                           # Server entry point
│   └── package.json                         # Backend dependencies
│
├── frontend/
│   ├── src/
│   │   ├── pages/Login.jsx                # Login page
│   │   ├── pages/Register.jsx             # Registration page
│   │   ├── pages/Dashboard.jsx            # Dashboard page (protected)
│   │   ├── components/ProtectedRoute.jsx # Route protection component
│   │   ├── services/api.js                # API service for HTTP requests
│   │   ├── App.jsx                         # Main React app component
│   │   └── index.js                        # React entry point
│   └── package.json                         # Frontend dependencies


---

## Features

- User registration and login with JWT authentication
- Protected routes for authenticated users
- CRUD operations for tasks
- Separate frontend (React) and backend (Node.js + Express) code
- MongoDB database integration

---

## Installation

### Backend

1. Navigate to the backend folder:

   ```bash
   cd backend

2. Install dependencies:
    
    ```bash
    npm install

3. Create a .env file in backend/ and add your MongoDB connection string:
    
    ```bash
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    PORT=5000

4. Start the backend server:
    
    ```bash
    npm run dev

---

### Frontend

1. Navigate to the frontend folder:
    
    ```bash
    cd frontend

2. Install dependencies:
    
    ```bash
    npm install

3. Start the frontend React app:
    
    ```bash
    npm start

---

### Usage

1. Open the frontend app in the browser (default: http://localhost:3000)

2. Register a new user

3. Login using registered credentials

4. Access the dashboard to manage tasks

---

### Tech Stack

Frontend: React, Axios, React Router

Backend: Node.js, Express, MongoDB, Mongoose, JWT

Authentication: JSON Web Tokens (JWT)

Others: dotenv for environment variables, bcrypt for password hashing

---

## Contact

For any queries or collaboration, you can reach me at:

- **Name:** Ramu Battula
- **Email:** ramubattula555@gmail.com
- **GitHub:** [https://github.com/ramubgithub](https://github.com/ramubgithub)

