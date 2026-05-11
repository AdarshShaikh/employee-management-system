# Employee Management Frontend

Next.js App Router dashboard with protected routes, Redux Toolkit state, Axios services, React Hook Form + Zod validation, reusable components, dark mode, responsive layout, CRUD modals, CSV export, search, filters, sorting, and pagination.

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Flow

1. Register an admin account.
2. The app stores access and refresh tokens and loads `/auth/profile`.
3. Dashboard fetches analytics and employees.
4. Admin users can create, update, delete, bulk delete, upload profile images, and export CSV.
5. User role can view dashboard data but cannot mutate employee records.
