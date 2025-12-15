# Rancangan Website Komunitas Roblox

## Konsep & Tema Website
Website komunitas Roblox bernama **Roblox Nexus** yang fokus pada kolaborasi antara pemain, developer, dan admin. Tema unik: "Nexus" sebagai pusat koneksi antar dunia Roblox, dengan desain futuristic yang menginspirasi kreativitas gaming. Realistis untuk tim kecil: Fitur modular, mudah diperluas tanpa kompleksitas berlebih.

## Struktur Halaman (Sitemap)
- **Halaman Publik**
  - Beranda (/)
  - Tentang (/about)
  - Forum (/forum)
  - Event (/events)
  - Developer Hub (/developer)
  - Leaderboard (/leaderboard)
- **Halaman Auth**
  - Login (/login)
  - Register (/register)
- **Halaman User (Setelah Login)**
  - Profil (/profile/:id)
  - Dashboard (/dashboard)
  - Notifikasi (/notifications)
- **Halaman Admin/Moderator**
  - Admin Dashboard (/admin)
  - Moderasi (/admin/moderation)
  - Manajemen User (/admin/users)

## Fitur Utama
### Fitur Inti
- **Auth JWT**: Register/Login/Logout dengan JWT Access & Refresh Token.
- **Profil User Roblox**: Tampilkan username Roblox, avatar, bio, dan statistik (games played, followers).
- **Forum Diskusi**: Post, Comment, Like, Report. Kategori: General, Game Dev, Events.
- **Event Komunitas**: Buat/join event Roblox, dengan RSVP dan notifikasi.

### Fitur Developer
- **Developer Hub**: Dashboard untuk developer, upload project.
- **Game/Project Showcase**: Gallery games dengan vote dan komentar.
- **Script & Asset Sharing**: Upload/download script/asset dengan rating.
- **Job/Collaboration Board**: Post lowongan kolaborasi.

### Fitur Sosial
- **Follow User**: Follow/unfollow user lain.
- **Notifikasi**: Real-time notif untuk likes, comments, follows.
- **Leaderboard Komunitas**: Rank berdasarkan kontribusi (posts, likes, dll.).

### Fitur Admin & Moderasi
- **Dashboard Admin**: Statistik, logs.
- **Manajemen User & Role**: Assign role (User/Moderator/Admin).
- **Moderasi Konten**: Approve/reject posts, ban user.
- **Sistem Report**: User report konten, admin review.

### Keamanan
- JWT Access & Refresh Token.
- Password hashing dengan bcrypt.
- Rate limiting (express-rate-limit).
- Input validation (class-validator).
- Anti-spam (captcha untuk posts).

## UI/UX Design (Konsep)
- **Tema**: Dark mode default dengan accent biru Roblox. Responsive untuk mobile/desktop.
- **Komponen Utama**: Navbar dengan search, sidebar untuk navigasi, card-based layout untuk posts/events.
- **Wireframe Sederhana**:
  - Beranda: Hero banner, featured posts, upcoming events.
  - Forum: List posts dengan filter kategori, search bar.
  - Profil: Avatar, stats, recent activity.

## Teknologi yang Digunakan
- **Front-end**: React.js + React Router + Axios + Tailwind CSS.
- **Back-end**: NestJS + REST API + JWT + TypeORM.
- **Database**: MySQL (managed).
- **Deployment**: Front-end Vercel, Back-end Railway, DB PlanetScale/MySQL managed.

## Metode Pengembangan
**Incremental Development** dengan Agile sprints 2 minggu. Alasan: Cocok tim kecil, fokus MVP dulu (auth + forum), lalu tambah fitur bertahap. Mudah track progress tanpa overhead Scrum.

## Keamanan & Moderasi
- JWT untuk auth, rate limiting API.
- Moderasi: Auto-flag spam, manual review reports.
- Logging semua actions untuk audit.

## Skalabilitas (Future Plan)
- **Tahap 1 (MVP)**: Auth, Profil, Forum dasar.
- **Tahap 2**: Event, Developer Hub, Notifikasi.
- **Tahap 3**: Leaderboard, Moderasi, Integrasi Roblox API.
- Saran: Gunakan microservices jika traffic tinggi, cache Redis, CDN untuk assets.

## Diagram Alur Sistem
```
User (Browser)
↓ (HTTP/HTTPS)
React.js Front-end (Vercel)
↓ (Axios + JWT)
NestJS API (Railway)
↓ (TypeORM)
MySQL Database (Managed)
```

## Rekomendasi Teknologi Tambahan
- **Socket.io**: Untuk real-time notifikasi (mudah setup, scalable untuk tim kecil).
- **Cloudinary**: Upload gambar/avatar (managed, gratis tier awal).
- **Sentry**: Error monitoring (essential untuk production).

## MVP & Roadmap Pengembangan
- **MVP**: Auth, Profil, Forum (Post/Comment).
- **Roadmap**:
  1. Setup proyek, auth, profil (2 minggu).
  2. Forum + event (2 minggu).
  3. Developer hub + sosial (2 minggu).
  4. Admin + moderasi, deploy (2 minggu).
