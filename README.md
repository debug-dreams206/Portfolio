# Portfolio Website

A modern and responsive personal portfolio website developed to showcase projects, skills, and contact information. The application is built using React for the frontend, Node.js and Express for the backend, and MongoDB for data storage.

## Features

* Responsive and user-friendly interface
* Dynamic project showcase
* Contact form with backend integration
* MongoDB database connectivity
* REST API using Express.js
* Modern UI design

## Tech Stack

### Frontend

* React.js
* Vite
* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB

## Project Structure

```text
Portfolio/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/debug-dreams206/Portfolio.git
cd Portfolio
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

## API Endpoints

### Projects

```http
GET /projects
```

### Contact

```http
POST /contact
```

## Author

**Malekar Akhila**

GitHub: https://github.com/debug-dreams206

## License

This project is developed for educational and portfolio purposes.
