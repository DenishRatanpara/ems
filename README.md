# Employee Management System (EMS)

Full-stack Employee Management System with role-based authentication (Admin & Employee), dynamic dashboards, leave management, and CRUD operations.

## Features

- **Authentication**: Admin and Employee roles with JWT
- **Admin Dashboard**: Dynamic stats (employees, departments, pending leaves, salary paid)
- **Employee Dashboard**: Personal stats (leaves taken, remaining, salary)
- **Leave Management**: Apply, view, delete (employee) | Approve/Reject (admin)
- **Department CRUD**: Create, read, update, delete
- **Employee CRUD**: Add, view, edit employees
- **Salary Management**: Add salary (admin), view salary (employee)

## Setup

### Backend

```bash
cd backend
npm install
```

Create `.env` in backend folder:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ACCESS_TOKEN_EXPIRY=7d
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=30d
CORS_ORIGIN=http://localhost:5173
```

```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Default Admin Login

- **Email**: denish@d.com
- **Password**: denish

(Seeded on first backend start)

## API Base URL

Frontend uses `http://localhost:5000` - ensure backend is running on port 5000.
