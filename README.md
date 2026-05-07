# PRABSKIE PORTAL - Link Start ⚔️

Portal aplikasi futuristik dengan tema **Sword Art Online (SAO)**. Dirancang untuk memberikan pengalaman "Link Start" yang imersif bagi pengguna sebelum mengakses dashboard utama.

## 🌟 Fitur Utama

- **Link Start Entry**: Animasi pemuatan digital ikonik sebelum masuk ke portal.
- **Hacker Background**: Latar belakang Matrix-style (Digital Rain) menggunakan Canvas yang ringan dan performan.
- **Player Identification**: Form login ala game online untuk personalisasi nama pemain.
- **Dynamic Portal Grid**: Daftar aplikasi dikelola melalui file konfigurasi eksternal untuk kemudahan maintenance.
- **Glassmorphism UI**: Desain antarmuka premium dengan efek kaca transparan dan aksen neon.

## 🛠️ Tech Stack

- **Framework**: [Vite](https://vitejs.dev/)
- **Logic**: Vanilla JavaScript (ES6 Modules)
- **Styling**: Vanilla CSS (CSS3 Custom Properties)
- **Icons**: Lucide/SVG Inline

## 🚀 Panduan Instalasi

### 1. Clone Repositori
```bash
git clone https://github.com/username/portal-sao.git
cd portal-sao
```

### 2. Instal Dependensi
```bash
npm install
```

### 3. Konfigurasi Data Portal
Karena data portal di-ignore oleh Git untuk alasan keamanan/privasi, Anda perlu membuat file konfigurasi secara manual:
1. Salin file `portals.js.example` menjadi `portals.js`:
   ```bash
   cp portals.js.example portals.js
   ```
2. Edit `portals.js` dan tambahkan daftar aplikasi Anda di dalam array `portals`.

### 4. Jalankan Development Server
```bash
npm run dev
```
Buka browser di `http://localhost:5173` untuk melihat hasilnya.

## 📁 Struktur Folder
- `index.html`: Struktur utama UI.
- `style.css`: Sistem desain, animasi, dan layout.
- `main.js`: Logika aplikasi (Login, Animation Sequence, Hacker Background).
- `portals.js`: Konfigurasi daftar aplikasi (Dinamis).
- `public/`: Folder untuk aset statis (Logo, dsb).

---

> [!NOTE]  
> Project ini dikembangkan dengan fokus pada performa dan estetika visual yang tinggi. Jangan lupa untuk mengganti nama sistem di `index.html` sesuai keinginan Anda.

**Welcome to the World of Aincrad!** 🌌
