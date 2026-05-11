# Employee Management System

Production-ready full-stack CRUD application with authentication, role-based access, employee management, uploads, dashboard analytics, CSV export, search, filtering, sorting, and pagination.

## Architecture

- `backend/`: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, Multer.
- `frontend/`: Next.js App Router, React, Tailwind CSS, Axios, React Hook Form, Zod, Redux Toolkit.
- `docs/`: API docs, architecture notes, and Postman collection.

## Local Setup

Backend:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Frontend:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Docker:

```bash
docker compose up --build
```

## Documentation

- Architecture: `docs/ARCHITECTURE.md`
- API docs: `docs/API.md`
- Postman: `docs/EmployeeManagement.postman_collection.json`
