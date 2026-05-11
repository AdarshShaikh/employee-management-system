# Employee Management System Architecture

## Overview

The project is split into two loosely coupled apps:

- `backend`: Express REST API using MVC + service layers.
- `frontend`: Next.js App Router dashboard using Redux Toolkit, Axios, React Hook Form, Zod, and Tailwind CSS.

## Database Schema

### User

| Field | Type | Notes |
| --- | --- | --- |
| name | String | Required |
| email | String | Unique, indexed |
| password | String | bcrypt hash, never selected by default |
| role | `admin` or `user` | RBAC |
| tokenVersion | Number | Refresh token revocation |
| createdAt / updatedAt | Date | Mongoose timestamps |

### Employee

| Field | Type | Notes |
| --- | --- | --- |
| name | String | Required, indexed |
| email | String | Unique, indexed |
| phone | String | Required |
| department | String | Required, filterable |
| position | String | Required |
| salary | Number | Required, sortable |
| status | `active`, `inactive`, `on_leave` | Filterable |
| profileImage | String | Uploaded file path |
| createdBy | ObjectId User | Audit reference |
| createdAt / updatedAt | Date | Mongoose timestamps |

### ActivityLog

Tracks `employee.created`, `employee.updated`, and `employee.deleted` actions for dashboard activity.

## Authentication Flow

1. User registers or logs in.
2. Backend validates input and checks credentials.
3. Passwords are stored as bcrypt hashes.
4. Backend returns access and refresh JWTs and also sets secure HTTP-only cookies.
5. Frontend stores tokens for API Authorization and uses Axios interceptors.
6. Expired access tokens trigger `/api/auth/refresh`.
7. Logout increments `tokenVersion`, invalidating older refresh tokens.

## API Endpoints

| Method | Endpoint | Role |
| --- | --- | --- |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/refresh` | Public |
| GET | `/api/auth/profile` | Authenticated |
| POST | `/api/auth/logout` | Authenticated |
| GET | `/api/employees` | Authenticated |
| POST | `/api/employees` | Admin |
| GET | `/api/employees/:id` | Authenticated |
| PATCH | `/api/employees/:id` | Admin |
| DELETE | `/api/employees/:id` | Admin |
| DELETE | `/api/employees/bulk` | Admin |
| GET | `/api/employees/stats` | Authenticated |
| GET | `/api/employees/export` | Authenticated |

## Best Practices Included

- MVC controllers with service-level business logic.
- Centralized validation and error handling.
- Helmet, CORS, rate limiting, input sanitization, compression.
- Refresh token revocation using `tokenVersion`.
- Reusable frontend form, modal, table, button, card, and layout components.
- Debounced search, pagination, sorting, filtering, CSV export, file uploads, analytics.
- RBAC both in backend APIs and frontend UI rendering.

## Interview Explanation Points

- The API is stateless for access tokens while refresh tokens can be revoked through `tokenVersion`.
- Controllers stay thin; services own business workflows and activity logging.
- Query building is centralized for pagination, filtering, sorting, and search.
- Frontend API calls are abstracted behind services, keeping components independent from endpoint details.
- Protected UI loads profile on entry and redirects unauthenticated users.
- Admin-only actions are hidden in the UI and enforced again on the server.
