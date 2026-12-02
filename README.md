# GlucoCare – Blood Glucose Tracker

A full-stack web application to record, manage, and monitor blood glucose readings with secure authentication, reports, statistics, and visual trends.

## Live Demo

- **Frontend:** https://sweety-glucose-tracker-eight.vercel.app/
- **Backend API:** https://sweety-glucose-tracker-d0xu.onrender.com
- **GitHub Repository:** https://github.com/RajatKumarNayak123/sweety-glucose-tracker

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- User-specific glucose records
- Add, view, update, and delete glucose readings
- Four daily time slots:
  - Morning
  - After breakfast
  - After lunch
  - After dinner
- Input validation and duplicate reading prevention
- Daily, month-to-date, and previous-month reports
- Highest, lowest, and average glucose statistics
- Glucose trend chart
- Responsive dashboard

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcrypt |
| Charts | Recharts |
| Deployment | Vercel, Render, Neon |

## Project Structure

```text
sweety-glucose-tracker/
├── backend/
│   ├── scripts/
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── routes/
│   ├── schema.sql
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/RajatKumarNayak123/sweety-glucose-tracker.git
cd sweety-glucose-tracker
```

### 2. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE glucocare;
```

Import the database schema:

```bash
psql -d glucocare -f backend/schema.sql
```

The schema creates the users and glucose_readings tables with the required constraints and relationships.

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/glucocare
JWT_SECRET=your_long_random_secret
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Replace the database password and JWT secret with your own values.

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

For production-style startup:

```bash
npm start
```

### 4. Seed Demo Data (Optional)

To create a demo user and sample glucose readings in your local database:

```bash
npm run seed
```

Demo credentials created by the seed script:

- **Email:** demo@sweety.com
- **Password:** demo123

**Important:** Run the seed command only against a local development database. Do not run it against the production database.

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

**Local development note:** The frontend currently uses the deployed Render API URL directly in `frontend/src/App.jsx`. To connect it to a locally running backend, replace the deployed API base URL with `http://localhost:5000` in that file.

## API Endpoints

All glucose and report endpoints require a valid JWT token.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login |

### Glucose Readings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/glucose` | Add a reading |
| GET | `/api/glucose` | Get user's readings |
| PUT | `/api/glucose/:id` | Update a reading |
| DELETE | `/api/glucose/:id` | Delete a reading |

### Reports

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reports/summary` | Glucose statistics |
| GET | `/api/reports/daily?date=YYYY-MM-DD` | Daily report |
| GET | `/api/reports/month-to-date?date=YYYY-MM-DD` | Month-to-date report |
| GET | `/api/reports/previous-month` | Previous month's report |

## Validation Rules

- Glucose values must be whole numbers between 40 and 600 mg/dL.
- Future reading dates are not allowed.
- Only the four supported time slots are accepted.
- A user can add only one reading per time slot per day.
- Users can access and manage only their own readings.

## Checks

Frontend lint:

```bash
cd frontend
npm run lint
```

Frontend production build:

```bash
npm run build
```

An automated backend test suite is not currently configured.

## Notes and Future Improvements

- The application uses mg/dL as the glucose measurement unit.
- Authentication is handled using JWT tokens.
- Database access is restricted to the authenticated user.
- Future improvements could include automated backend and frontend tests, pagination, and additional reporting features.

## Author

Developed as a full-stack development project using React.js, Node.js, Express.js, and PostgreSQL.