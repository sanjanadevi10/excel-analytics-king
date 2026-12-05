# Excel Analytics Platform (MERN)

Two separate apps: `backend/` (Express + MongoDB) and `frontend/` (React + Vite).
Requires Node.js 18+ and MongoDB (local or Atlas).

## 1. Backend
cd backend
npm install
cp .env.example .env        # then edit MONGO_URI and JWT_SECRET
npm run seed:admin          # creates the admin from ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev                 # http://localhost:5000

## 2. Frontend (new terminal)
cd frontend
npm install
npm run dev                 # http://localhost:5173

## MongoDB
Local: install MongoDB Community, keep MONGO_URI=mongodb://127.0.0.1:27017/excel_analytics
Atlas: create free cluster > Database Access (add user) > Network Access (allow your IP)
> Connect > Drivers > copy the string into MONGO_URI (put your password and DB name in it).

## Deploy
Backend: Render (set env vars; start command `npm start`). Frontend: Netlify
(build `npm run build`, publish `dist`, env VITE_API_URL=https://<backend>/api).
Set backend CLIENT_URL to the Netlify URL.
