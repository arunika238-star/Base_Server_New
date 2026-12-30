# Laundry Ceria

Aplikasi manajemen laundry berbasis **Node.js + Express + SQLite** (satu server untuk semua platform) dan **React + TypeScript** (Vite).

## Struktur Project

- `base_server/` — REST API Node.js + Express + SQLite3 (`http://localhost:3000`)
- `ceriaLaundry-frontend/` — Web Admin React + TypeScript (`http://localhost:5173`)
- `ceriaLaundry-mobile/` — Aplikasi Mobile React Native + Expo (`Pelanggan` & `Staf/Owner`)
- `ceriaLaundry-desktop/` — Aplikasi Desktop C# WinForms (.NET 10)

## Menjalankan Backend

```bash
cd base_server
npm install
npm start
```

Database `base_server/database.sqlite` dibuat dan diisi data awal secara otomatis dari `src/sql_scripts/init.sql` saat server pertama kali dijalankan.

## Menjalankan Frontend

```bash
cd ceriaLaundry-frontend
npm install
npm run dev
```

Frontend berjalan di **http://localhost:5173** dan terhubung ke API backend (`VITE_API_URL=http://localhost:3000/api`).

## Menjalankan Mobile (Expo)

```bash
cd ceriaLaundry-mobile
npm install
npx expo start
```

Untuk pengujian di HP fisik (Expo Go), pastikan HP dan komputer berada di jaringan Wi-Fi yang sama. URL API otomatis mengikuti host Expo dev server, atau dapat diubah langsung melalui ikon pengaturan di layar Login maupun file `.env` (`EXPO_PUBLIC_API_URL=http://<IP_KOMPUTER>:3000/api`).

## Menjalankan Desktop (WinForms)

```bash
cd ceriaLaundry-desktop
dotnet run
```

Pastikan `base_server` sudah berjalan agar aplikasi desktop dapat terhubung ke REST API.

## Akun Default Server

- **Username**: `admin`
- **Password**: `admin123`

- **Username**: `pelanggan`
- **Password**: `pelanggan123`


Atau buat akun baru melalui halaman `/register`.
