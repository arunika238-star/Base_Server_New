# Laundry Ceria

Aplikasi manajemen laundry berbasis **Node.js + Express + SQLite** (satu server untuk semua platform) dan **React + TypeScript** (Vite).

## Struktur Project

- `backend/` — REST API Node.js + Express + SQLite3 (`http://localhost:3000`)
- `frontend/` — Web Admin React + TypeScript (`http://localhost:5173`)

## Menjalankan Backend

```bash
cd backend
npm install
npm start
```

Database `backend/database.sqlite` dibuat dan diisi data awal secara otomatis dari `src/sql_scripts/init.sql` saat server pertama kali dijalankan.

## Menjalankan Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan di **http://localhost:5173** dan terhubung ke API backend (`VITE_API_URL=http://localhost:3000/api`).

## Akun Default Server

- **Username**: `admin`
- **Password**: `admin123`

Atau buat akun baru melalui halaman `/register`.
