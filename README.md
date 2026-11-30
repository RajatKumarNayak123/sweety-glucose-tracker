# GlucoCare – Blood Glucose Tracker

A full-stack web application that helps users record, manage, and monitor their blood glucose readings.

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- User-specific glucose records
- Add, view, update, and delete glucose readings
- Input validation and duplicate reading prevention
- Daily, monthly, and previous-month reports
- Glucose statistics: highest, lowest, average, and total readings
- Glucose trend chart
- Responsive dashboard

## Tech Stack

**Frontend:** React.js, Vite, CSS, Recharts

**Backend:** Node.js, Express.js

**Database:** PostgreSQL

**Authentication:** JWT, bcrypt

## Project Structure

```text
Sweety-Glucose-Tracker/
├── backend/
├── frontend/
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Sweety-Glucose-Tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

### Authentication

| Method | Endpoint |
|---|---|
| POST | `/api/auth/signup` |
| POST | `/api/auth/login` |

### Glucose Readings

| Method | Endpoint |
|---|---|
| POST | `/api/glucose` |
| GET | `/api/glucose` |
| PUT | `/api/glucose/:id` |
| DELETE | `/api/glucose/:id` |

### Reports

| Method | Endpoint |
|---|---|
| GET | `/api/reports/summary` |
| GET | `/api/reports/daily?date=YYYY-MM-DD` |
| GET | `/api/reports/month-to-date?date=YYYY-MM-DD` |
| GET | `/api/reports/previous-month` |

All glucose and report endpoints require JWT authentication.

## Validation

- Glucose values must be between 40 and 600 mg/dL.
- Future dates are not allowed.
- Valid time slots are required.
- Duplicate readings are prevented.
- Users can access and manage only their own readings.

## Author

Developed as a full-stack development project.