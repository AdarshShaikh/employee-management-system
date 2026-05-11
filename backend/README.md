# Employee Management API

Express + MongoDB REST API with JWT authentication, refresh tokens, role-based access, validation, uploads, logging, rate limiting, dashboard aggregation, CSV export, and standardized responses.

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

The API runs on `http://localhost:5000` by default.

If MongoDB is not installed locally, set `MONGODB_URI=memory` in `.env` for a development-only in-memory database.

## Core Endpoints

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Register user |
| POST | `/api/auth/login` | Public | Login user |
| POST | `/api/auth/refresh` | Public | Refresh session |
| GET | `/api/auth/profile` | Auth | Current user |
| POST | `/api/auth/logout` | Auth | Revoke refresh token |
| GET | `/api/employees` | Auth | List, search, filter, sort, paginate |
| POST | `/api/employees` | Admin | Create employee with optional image |
| GET | `/api/employees/:id` | Auth | Get employee |
| PATCH | `/api/employees/:id` | Admin | Update employee |
| DELETE | `/api/employees/:id` | Admin | Delete employee |
| DELETE | `/api/employees/bulk` | Admin | Bulk delete |
| GET | `/api/employees/stats` | Auth | Dashboard analytics |
| GET | `/api/employees/export` | Auth | CSV export |

## Query Options

`GET /api/employees?page=1&limit=10&search=alex&department=Engineering&status=active&sortBy=salary&sortOrder=desc`

## Schema

Employee: `name`, `email`, `phone`, `department`, `position`, `salary`, `status`, `profileImage`, `createdBy`, `createdAt`.
