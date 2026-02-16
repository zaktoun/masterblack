# 🎸 Masterblack - Band Management App

<div align="center">

![Masterblack Logo](https://img.shields.io/badge/Masterblack-Band%20App-purple?style=for-the-badge&logo=music)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss)

*Aplikasi Manajemen Band Modern untuk Mengelola Semua Kebutuhan Band Anda*

[🚀 Live Demo](#) • [📱 Download APK](#) • [📖 Documentation](#)

</div>

## 🌟 Tentang Aplikasi

**Masterblack** adalah aplikasi manajemen band yang dikembangkan dengan passion dan dedikasi tinggi untuk membawa pengalaman manajemen band ke level berikutnya. Aplikasi ini dirancang khusus untuk band-band Indonesia yang ingin mengorganisir semua aspek kegiatan musik mereka dalam satu platform yang elegan dan mudah digunakan.

### 🎯 Fitur Utama

#### 🎵 **Manajemen Musik**
- 📝 **Repertoar Lagu** - Kelola lagu dengan detail lengkap (key, tempo, genre, lirik, chord)
- 🎼 **Notasi & Chord** - Tampilan chord dan lirik yang mudah dibaca
- 🎧 **Music Player** - Player terintegrasi untuk preview lagu
- 🔍 **Pencarian & Filter** - Cari lagu berdasarkan judul atau genre

#### 👥 **Manajemen Anggota**
- 👤 **Profil Anggota** - Informasi lengkap setiap personel
- 🎸 **Instrumen & Role** - Tracking peran dan instrumen setiap anggota
- 📞 **Kontak** - Database kontak terintegrasi
- 🟢 **Status Online** - Indikator ketersediaan anggota

#### 📅 **Jadwal & Event**
- 🗓️ **Kalender Event** - Jadwal latihan, gig, dan recording
- 📍 **Lokasi & Waktu** - Detail lengkap setiap event
- 📝 **Catatan** - Informasi tambahan untuk setiap kegiatan
- 🔔 **Reminder** - Notifikasi event mendatang

#### 📊 **Dashboard Analytics**
- 📈 **Statistik Real-time** - Monitoring aktivitas band
- ⏱️ **Jam Latihan** - Tracking total waktu latihan
- 🏆 **Prestasi** - Dokumentasi pencapaian band
- 📱 **Mobile Responsive** - Perfect untuk HP Redmi 8 dan device lainnya

## 🛠️ Teknologi yang Digunakan

### 💻 **Frontend**
- **Next.js 16** - React framework dengan App Router
- **TypeScript 5** - Type safety dan better development experience
- **Tailwind CSS 4** - Styling modern dengan dark theme
- **shadcn/ui** - Komponen UI yang elegan dan konsisten
- **Lucide Icons** - Icon library yang modern

### 🎨 **Design System**
- **Dark Theme** - Eye-friendly untuk sesi latihan malam
- **Gradient Accents** - Purple to pink untuk branding yang kuat
- **Mobile-First** - Optimized untuk layar 5-6 inch
- **Smooth Animations** - Micro-interactions yang memikat

### 📱 **Mobile Optimization**
- **Progressive Web App** - Bisa diinstall seperti native app
- **Touch-Friendly** - UI elements yang mudah di-tap
- **Performance** - Fast loading bahkan di device kelas menengah
- **Responsive Design** - Perfect untuk Redmi 8, Samsung, iPhone, dll

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau bun
- HP Android (optional, untuk testing)

### Installation
```bash
# Clone repository
git clone https://github.com/username/masterblack-band-app.git
cd masterblack-band-app

# Install dependencies
bun install

# Run development server
bun run dev

# Open browser
# Aplikasi akan running di http://localhost:3000
```

### Mobile Setup
```bash
# Build untuk production
bun run build

# Start production server
bun start

# Akses via HP di jaringan yang sama
# Buka http://[IP-KOMPUTER]:3000
```

## 📱 Screenshots

<div align="center">

### 📱 Mobile View (Redmi 8 Optimized)
![Mobile Dashboard](https://via.placeholder.com/300x600/1a1a1a/ffffff?text=Mobile+Dashboard)
![Song Management](https://via.placeholder.com/300x600/1a1a1a/ffffff?text=Song+Management)

### 💻 Desktop View
![Desktop Dashboard](https://via.placeholder.com/800x400/1a1a1a/ffffff?text=Desktop+Dashboard)
![Band Profile](https://via.placeholder.com/800x400/1a1a1a/ffffff?text=Band+Profile)

</div>

## 🏗️ Architecture

```
masterblack/
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📄 page.tsx          # Main application
│   │   ├── 📄 layout.tsx        # Root layout
│   │   └── 📄 globals.css       # Global styles
│   ├── 📁 components/
│   │   └── 📁 ui/               # shadcn/ui components
│   ├── 📁 lib/
│   │   ├── 📄 utils.ts          # Utility functions
│   │   └── 📄 db.ts             # Database connection
│   └── 📁 hooks/                # Custom React hooks
├── 📁 public/
├── 📄 package.json
├── 📄 tailwind.config.ts
├── 📄 next.config.ts
└── 📄 README.md
```

## 🎯 Use Cases

### 🎸 **Untuk Band Indie**
- Manajemen repertoar untuk gigs
- Koordinasi jadwal latihan
- Sharing chord dan lirik

### 🎤 **Untuk Band Cover**
- Organisasi setlist berdasarkan event
- Tracking progress latihan
- Manajemen personel

### 🎹 **Untuk Band Komersil**
- Professional band management
- Client project tracking
- Performance analytics

## 🔧 Configuration

### Environment Variables
```env
# Database
DATABASE_URL="file:./dev.db"

# App Configuration
NEXT_PUBLIC_APP_NAME="Masterblack"
NEXT_PUBLIC_APP_VERSION="1.0.0"
```

### Database Setup
```bash
# Push schema to database
bun run db:push

# (Optional) Seed sample data
bun run db:seed
```

## 🤝 Contributing

**Dikembangkan dengan ❤️ oleh [Your Name]** - Seorang Fullstack Developer yang passionate dengan musik dan teknologi.

### 🌟 Why I Built This
Sebagai musician sekaligus developer, saya melihat banyak band Indonesia kesulitan mengorganisir kegiatan mereka. Aplikasi ini lahir dari pengalaman pribadi dan keinginan untuk membantu komunitas musik Indonesia berkembang lebih baik.

### 📧 Get in Touch
- 📧 Email: your.email@example.com
- 🐙 GitHub: github.com/yourusername
- 💼 LinkedIn: linkedin.com/in/yourusername
- 🎵 Instagram: @yourusername

### 🔥 How to Contribute
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

<div align="center">

**© 2024 [Your Name] - All Rights Reserved**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Made with 🎸 and ☕ in Indonesia**

![Indonesia Flag](https://img.shields.io/badge/Made%20in-Indonesia-red?style=for-the-badge)

</div>