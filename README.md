# Excel Analytics Platform (MERN)

# Excel Analytics King

Upload .xls/.xlsx files, choose X and Y axes, and generate bar, line, pie, scatter and 3D column charts. Download charts as PNG or PDF.

## Features
- User and admin login (JWT)
- Excel upload and parsing (SheetJS)
- 2D and 3D charts (Chart.js, Three.js)
- Upload history saved in MongoDB
- Admin panel to manage users

## Tech stack
MongoDB, Express.js, React (Vite), Node.js, Redux Toolkit, Tailwind CSS

## Run locally
Backend: cd backend, npm install, create .env (see .env.example), npm run seed:admin, npm run dev
Frontend: cd frontend, npm install, npm run dev
## Deploy
Backend: Render (set env vars; start command `npm start`). Frontend: Netlify
(build `npm run build`, publish `dist`, env VITE_API_URL=https://<backend>/api).
Set backend CLIENT_URL to the Netlify URL.
