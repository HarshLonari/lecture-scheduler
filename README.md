# Online Lecture Scheduling Module

A web-based application designed to simplify and manage online lecture scheduling, course management, and instructor coordination.

## Features

- **Authentication:** Secure user login and authentication.
- **Dashboard:** Overview of lectures and scheduling activities.
- **Course Management:** Create and manage courses.
- **Faculty Management:** Manage instructor information.
- **Lecture Scheduling:** Schedule and manage lectures with relevant course and instructor details.
- **Instructor Dashboard:** Dedicated interface for instructors.
- **Role-Based Access:** Separate access based on user roles.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- Tailwind CSS
- React Router
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Project Structure

```text
lecture-scheduler/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── package.json
└── README.md
```

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/HarshLonari/lecture-scheduler.git
cd lecture-scheduler
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Developer

**Harsh Lonari**

- GitHub: https://github.com/HarshLonari
- Project Repository: https://github.com/HarshLonari/lecture-scheduler

---

Developed as an Online Lecture Scheduling Module project.