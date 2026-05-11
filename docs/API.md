# API Documentation

Base URL: `http://localhost:5000/api`

## Auth

### Register

`POST /auth/register`

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "Password123",
  "role": "admin"
}
```

### Login

`POST /auth/login`

```json
{
  "email": "admin@example.com",
  "password": "Password123"
}
```

### Profile

`GET /auth/profile`

Header: `Authorization: Bearer <accessToken>`

## Employees

### List

`GET /employees?page=1&limit=10&search=alex&department=Engineering&status=active&sortBy=salary&sortOrder=desc`

### Create

`POST /employees`

Use `multipart/form-data`:

- `name`
- `email`
- `phone`
- `department`
- `position`
- `salary`
- `status`
- `profileImage`

### Update

`PATCH /employees/:id`

Use `multipart/form-data` with any fields to update.

### Delete

`DELETE /employees/:id`

### Bulk Delete

`DELETE /employees/bulk`

```json
{
  "ids": ["employeeObjectId"]
}
```

### Dashboard Statistics

`GET /employees/stats`

### CSV Export

`GET /employees/export`
