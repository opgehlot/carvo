# Carvo - Vehicle Management System

A production-ready MERN stack Vehicle Management System with role-based authentication, separate dashboards for Admin, Mechanic, and User roles, and complete CRUD operations.

## Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios, React Hook Form, React Toastify, Recharts

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Helmet, Rate Limiter

## Features

- JWT authentication with HttpOnly cookies
- Role-based access control (Admin, Mechanic, User)
- Separate dashboards per role
- Vehicle CRUD with search, pagination, filtering
- Service booking and status tracking
- Mechanic assignment and repair management
- Admin analytics with charts
- Profile management and password change
- Image uploads (profile, vehicle, service)
- Dark mode support
- Responsive design (mobile, tablet, desktop)
- Toast notifications
- Input validation (frontend + backend)

## Project Structure

```
Carvo/
├── client/          # React frontend (Vite)
├── server/          # Express backend
└── README.md
```

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

## Setup Instructions

### 1. Clone and install dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure environment variables

**Server** — copy `server/.env.example` to `server/.env`:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vehicle_management
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

**Client** — copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed admin user

```bash
cd server
npm run seed:admin
```

Default admin credentials:
- **Email:** admin@carvo.com
- **Password:** Admin@123

### 4. Start the application

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## User Roles

| Role | Dashboard | Capabilities |
|------|-----------|-------------|
| **Admin** | `/admin/dashboard` | Manage users, mechanics, vehicles, bookings, reports |
| **Mechanic** | `/mechanic/dashboard` | View assigned vehicles, update repair status, add notes |
| **User** | `/user/dashboard` | Manage vehicles, book services, track service history |

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/profile` | Get profile |
| PUT | `/api/auth/profile` | Update profile |
| PUT | `/api/auth/change-password` | Change password |

### Vehicles
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/vehicles` | List vehicles |
| GET | `/api/vehicles/:id` | Get vehicle |
| POST | `/api/vehicles` | Create vehicle |
| PUT | `/api/vehicles/:id` | Update vehicle |
| DELETE | `/api/vehicles/:id` | Delete vehicle |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings` | List bookings |
| PUT | `/api/bookings/:id` | Update booking |
| DELETE | `/api/bookings/:id` | Delete booking |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Dashboard stats |
| GET | `/api/admin/users` | List users |
| GET | `/api/admin/mechanics` | List mechanics |
| POST | `/api/admin/mechanics` | Create mechanic |

## Security

- Passwords hashed with bcrypt (12 salt rounds)
- JWT stored in HttpOnly cookies
- Helmet security headers
- Rate limiting (100 req/15 min)
- CORS with credentials
- MongoDB injection prevention
- XSS sanitization
- Input validation on all routes
- Role-based route protection

## License

MIT
