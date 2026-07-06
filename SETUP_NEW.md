# Smart Tourist Safety Monitoring & Incident Response System

## Folder Structure
- `client` - React + Tailwind + Framer Motion + Leaflet
- `server` - Node.js + Express + MongoDB + JWT + Socket.io

## Prerequisites
- Node.js 18+
- MongoDB local running

## Environment
1. Copy `server/.env.example` to `server/.env`
2. Update values if needed.

## Install + Run
From project root:
```bash
npm run setup
npm run dev
```

Optional: copy `client/.env.example` to `client/.env` and set `VITE_API_URL` / `VITE_SOCKET_URL` if your API is not on `localhost:5000`.

## URLs
- Client: `http://localhost:5173`
- Server: `http://localhost:5000`

## Default Admin Login
- Email: `admin@touristsafe.local`
- Password: `Admin@123`

## Implemented Features
- Tourist registration/login (JWT + bcrypt)
- Admin login (seeded in DB)
- Protected routes (role-aware)
- Real-time location risk analysis (AI simulation)
- Geo-fencing unsafe zones and alerts
- SOS save + admin socket alert
- Incident reporting and admin monitoring
- Overpass map nearby emergency services
- Digital ID hash + QR generation and verification API
- Toast alerts + animations + dark/light toggle

## Key APIs
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/incidents`
- `GET /api/incidents`
- `PUT /api/incidents/:id`
- `POST /api/sos`
- `GET /api/sos`
- `PUT /api/sos/:id`
- `GET /api/notifications`
