# BuildRight Constructions Website

Professional construction and real-estate company website built with the MERN stack.

## Overview
BuildRight Constructions is a full-stack web application designed for a construction and real estate company. It features a professional, industrial-themed UI, project showcases, service listings, and an enquiry system connected to a MongoDB backend.

## Tech Stack
- **Frontend:** React, Tailwind CSS, Framer Motion, React Router DOM, Axios
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Database:** MongoDB (Local or Atlas)

## Features
- **Responsive Design:** Fully responsive layout for all devices.
- **Dynamic Content:** Projects and services displayed with smooth animations.
- **Enquiry Form:** Functional form that sends data to the backend API.
- **Admin Login:** UI for admin entry (ready for backend integration).
- **SEO Friendly:** Semantic HTML and proper hierarchy.

## Prerequisites
- Node.js installed
- MongoDB installed and running locally (or use an Atlas URI)

## Installation & Setup

### 1. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Configure Environment Variables:
Create a `.env` file in the `backend` folder (optional, defaults provided in code):
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/buildright_db
```

Start the Backend Server:
```bash
npm run dev
```
Server will run on `http://localhost:5000`.

### 2. Frontend Setup
Open a new terminal, navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

Start the Frontend Development Server:
```bash
npm run dev
```
Access the website at the URL provided (usually `http://localhost:5173`).

## Project Structure
- `backend/models`: Database schemas
- `backend/routes`: API endpoints
- `frontend/src/pages`: Website pages (Home, About, Services, etc.)
- `frontend/src/components`: Reusable components (Navbar, Footer, ProjectCard)

## API Endpoints
- `POST /api/enquiry`: Submit a new project enquiry.
- `GET /api/enquiry`: Retrieve all enquires (Admin).

## Default Admin Credentials (For Testing)
- **Email:** admin@buildright.com
- **Password:** admin123

---
*Built for BuildRight Constructions*
