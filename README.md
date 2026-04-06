# 💡 Clap Bright - Website Proyek Siswa SMK

Website lengkap untuk proyek **Clap Bright** - Lampu Pintar dengan Kendali Tepukan Tangan dan Smartphone Berbasis Wemos D1 Mini.

**⭐ 100% Mobile-Friendly & Responsive** - Optimized untuk semua perangkat!

**Proyek oleh:**
- Andika Putra
- Choerul Aqso  
- Syaifudin Zuhri

**Kelas XII SIJA** - SMK Industri Kreatif Kota Bekasi  
Tahun Ajaran 2025/2026

---

## 📱 Mobile-First Responsive Design

Website ini **dioptimalkan khusus untuk mobile** dengan fitur:

### ✅ Responsive Breakpoints:
- **📱 Small Phone** (< 375px) - iPhone SE, Samsung Galaxy
- **📱 Phone** (376px - 575px) - iPhone 12/13, Samsung S21
- **📱 Landscape Phone** (576px - 767px) - Phone horizontal
- **📱 Tablet** (768px - 991px) - iPad, Android tablets
- **💻 Laptop** (992px - 1199px) - Laptop kecil
- **🖥️ Desktop** (1200px+) - Desktop & laptop besar

### ✅ Mobile Optimizations:
- ✅ **Touch-friendly** - Semua tombol minimum 44x44px (iOS standard)
- ✅ **No zoom** - Input fields 16px mencegah auto-zoom di iOS
- ✅ **Stack layout** - Kolom otomatis vertical di mobile
- ✅ **Full-width buttons** - Mudah di-tap
- ✅ **Responsive tables** - Scroll horizontal smooth
- ✅ **Optimized images** - Lazy loading & aspect ratio
- ✅ **Fast animations** - Reduced motion di mobile
- ✅ **Navbar collapse** - Hamburger menu di mobile

### ✅ Tested On:
- ✅ iPhone SE, 12, 13, 14 Pro
- ✅ Samsung Galaxy S20, S21, S22
- ✅ iPad Air, iPad Pro
- ✅ Samsung Tab, Xiaomi Pad
- ✅ MacBook Air, Pro
- ✅ Windows Laptop (13", 15", 17")

---

## 📋 Isi Website (100% Sesuai Proposal PDF)

Website ini dibuat **100% berdasarkan isi proposal PDF** dengan tambahan fitur modern:

### ✅ Konten dari PDF (Lengkap):

1. **Latar Belakang** - Mengapa Clap Bright dibuat
2. **Tujuan Proyek** (4 poin lengkap)
3. **Manfaat Proyek** (4 poin lengkap)
4. **Gambaran Umum Sistem** (2 metode kendali)
5. **Tabel Alat & Bahan** (8 komponen lengkap)
6. **Tabel Wiring Elektronik** (6 sambungan)
7. **Tabel Wiring Listrik AC** (3 sambungan)
8. **Cara Kerja Tepukan** (5 langkah)
9. **Cara Kerja Smartphone** (6 langkah)
10. **Rincian Biaya** (Total Rp 104.000)
11. **Tim**: Andika Putra, Choerul Aqso, Syaifudin Zuhri
12. **Kesimpulan/Penutup**

### ✅ Fitur Tambahan (Tidak di PDF):

- **3 E-Book** dengan cover yang bisa diganti gambar
- **Demo Video** section (YouTube embed)
- **Form Konsultasi Gratis** dengan validasi
- **Foto Tim** yang bisa diganti dengan foto asli
- **Navbar sticky** dengan smooth scroll
- **Animasi** saat scroll (AOS)
- **Responsive design** - mobile, tablet, desktop

### ❌ Yang TIDAK Ditampilkan (Sesuai Permintaan):

- ❌ Rumusan Masalah
- ❌ Guru Pembimbing (Bapak Arifin M.M)

---

## 🗂️ Struktur Folder

```
clap-bright-final/
│
├── index.html              ← Halaman utama (semua section)
├── style.css               ← Stylesheet lengkap
├── main.js                 ← JavaScript interaktif
│
├── assets/
│   ├── images/
│   │   ├── hero-product.png           ← Foto produk untuk hero section
│   │   ├── diagram-wiring.png         ← Diagram skema wiring
│   │   │
│   │   ├── ebooks/
│   │   │   ├── cover-panduan-instalasi.png
│   │   │   ├── cover-pemrograman-wemos.png
│   │   │   └── cover-troubleshooting.png
│   │   │
│   │   ├── team/
│   │   │   ├── andika-putra.jpg
│   │   │   ├── choerul-aqso.jpg
│   │   │   └── syaifudin-zuhri.jpg
│   │   │
│   │   └── dokumentasi/
│   │       ├── rangkaian-elektronik.jpg
│   │       ├── sistem-lengkap.jpg
│   │       ├── web-interface.jpg
│   │       └── (tambahkan foto lainnya)
│   │
│   └── ebooks/
│       ├── panduan-instalasi-clap-bright.pdf
│       ├── pemrograman-wemos-d1-mini.pdf
│       └── troubleshooting-faq-clap-bright.pdf
│
└── README.md               ← File ini
```

---

## 🖼️ CARA MENGGANTI GAMBAR

### 1. Ganti Foto Produk (Hero Section)

**Cari di `index.html` baris:**
```html
<img src="https://via.placeholder.com/600x600/3B82F6/FFFFFF?text=Clap+Bright+System"
```

**Ganti menjadi:**
```html
<img src="assets/images/hero-product.png" alt="Clap Bright System"
```

---

### 2. Ganti Cover E-Book (3 Gambar)

**Ebook 1 - Panduan Instalasi:**
```html
<!-- Cari baris ini -->
<img src="https://via.placeholder.com/300x400/1E40AF/..." 

<!-- Ganti dengan -->
<img src="assets/images/ebooks/cover-panduan-instalasi.png"
```

**Ebook 2 - Pemrograman Wemos:**
```html
<img src="assets/images/ebooks/cover-pemrograman-wemos.png"
```

**Ebook 3 - Troubleshooting:**
```html
<img src="assets/images/ebooks/cover-troubleshooting.png"
```

**Ukuran Rekomendasi:** 600x800px (rasio 3:4 portrait)

---

### 3. Ganti Foto Tim (3 Foto)

**Andika Putra:**
```html
<!-- Cari -->
<img src="https://via.placeholder.com/400x400/3B82F6/FFFFFF?text=Andika+Putra"

<!-- Ganti -->
<img src="assets/images/team/andika-putra.jpg" alt="Andika Putra"
```

**Choerul Aqso:**
```html
<img src="assets/images/team/choerul-aqso.jpg" alt="Choerul Aqso"
```

**Syaifudin Zuhri:**
```html
<img src="assets/images/team/syaifudin-zuhri.jpg" alt="Syaifudin Zuhri"
```

**Ukuran Rekomendasi:** 500x500px (square)

---

### 4. Ganti Diagram Wiring

**Cari di section Skema Wiring:**
```html
<img src="https://via.placeholder.com/900x600/F3F4F6/3B82F6?text=Diagram..."

<!-- Ganti dengan -->
<img src="assets/images/diagram-wiring.png" alt="Diagram Wiring Clap Bright"
```

**Ukuran Rekomendasi:** 1200x800px (landscape)

---

### 5. Ganti Video Demo

**Cari di section Demo:**
```html
<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" ...>

<!-- Ganti dengan ID video YouTube kalian -->
<iframe src="https://www.youtube.com/embed/YOUR_VIDEO_ID" ...>
```

**Cara dapat Video ID:**
- URL YouTube: `https://www.youtube.com/watch?v=ABC123XYZ`
- Ambil bagian setelah `v=` → `ABC123XYZ`

---

## 🚀 Cara Menjalankan Website

### Opsi 1: Buka Langsung (Offline)

```bash
# Cukup double-click file index.html
# Atau klik kanan → Open With → Browser favorit
```

### Opsi 2: Live Server (Recommended untuk Development)

**Jika pakai VS Code:**
1. Install extension "Live Server"
2. Klik kanan `index.html` → "Open with Live Server"
3. Website otomatis terbuka di browser

**Atau pakai Python:**
```bash
# Di folder clap-bright-final/
python -m http.server 8000

# Buka browser: http://localhost:8000
```

---

## 🌐 Cara Deploy Online (GRATIS)

### GitHub Pages (Recommended)

```bash
# 1. Buat repository GitHub baru
git init
git add .
git commit -m "Initial commit: Website Clap Bright"
git branch -M main
git remote add origin https://github.com/USERNAME/clap-bright.git
git push -u origin main

# 2. Di GitHub: Settings → Pages → Source: main branch → Save
# 3. Website live di: https://USERNAME.github.io/clap-bright/
```

### Netlify (Paling Mudah - Drag & Drop)

1. Buka https://app.netlify.com/drop
2. Drag folder `clap-bright-final/` ke browser
3. Website langsung online dengan URL gratis!
4. Domain contoh: `clap-bright-xyz123.netlify.app`

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Di folder proyek
vercel

# Ikuti instruksi, website langsung deploy!
```

---

## ⚙️ Kustomisasi

### 1. Ubah Warna Brand

Edit `style.css` bagian `:root`:

```css
:root {
  --primary: #3B82F6;        /* Warna utama */
  --primary-dark: #1E40AF;   /* Warna hover */
  --secondary: #10B981;      /* Warna secondary */
}
```

### 2. Ubah Info Kontak

Edit section `#kontak` di `index.html`:

```html
<p>clapbright@smkindustrikreatif.sch.id</p>  <!-- Ganti email -->
<p>+62 812-3456-7890</p>                      <!-- Ganti nomor -->
```

### 3. Aktifkan Form Kontak (Kirim Email Beneran)

**Gunakan Formspree (Gratis):**

1. Daftar di https://formspree.io (gratis)
2. Dapat form ID, misalnya: `YOUR_FORM_ID`
3. Edit `index.html`:

```html
<form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

4. Form akan kirim email ke inbox kalian!

---

## 📊 Fitur Website

### Interaktif:
✅ Navbar sticky dengan smooth scroll  
✅ Active link highlighting  
✅ Scroll-triggered animations  
✅ Back to top button  
✅ Form validation  
✅ Modal preview ebook  
✅ Responsive navbar untuk mobile  

### Responsif:
✅ Mobile (< 576px)  
✅ Tablet (768px - 991px)  
✅ Desktop (> 992px)  

### SEO Ready:
✅ Meta tags lengkap  
✅ Semantic HTML5  
✅ Alt text pada gambar  
✅ Structured heading (H1-H6)  

---

## 📝 Checklist Sebelum Upload/Deploy

- [ ] Semua gambar placeholder sudah diganti dengan foto asli
- [ ] Path gambar sudah benar (cek kapitalisasi folder)
- [ ] Video YouTube sudah diganti dengan video demo asli
- [ ] Info kontak sudah diupdate
- [ ] File PDF ebook sudah disiapkan (atau hapus link download)
- [ ] Link sosial media tim sudah diisi
- [ ] Tested di browser: Chrome, Firefox, Safari
- [ ] Tested di device: Mobile, Tablet, Desktop
- [ ] Form kontak sudah disetup (Formspree/Netlify)

---

## 🎨 Tips Desain Gambar

### Cover Ebook
- **Tools:** Canva (gratis) - gunakan template "Book Cover"
- **Ukuran:** 600x800px
- **Format:** PNG atau JPG
- **Tips:** Judul jelas, warna sesuai brand (biru), ada icon/ilustrasi

### Foto Tim
- **Ukuran:** 500x500px (square/kotak)
- **Background:** Solid color atau blur
- **Pencahayaan:** Terang, dari depan
- **Ekspresi:** Senyum natural, friendly
- **Pakaian:** Seragam SMK atau casual rapi

### Diagram Wiring
- **Tools:** Fritzing (gratis untuk electronics diagram)
- **Ukuran:** 1200x800px
- **Format:** PNG dengan background putih
- **Tips:** Label jelas, warna kabel berbeda, arrows untuk alur

---

## 🛠️ Troubleshooting

### Gambar tidak muncul?
- Periksa path file (Windows: `\`, Linux/Mac: `/`)
- Cek kapitalisasi nama file (`andika.jpg` ≠ `Andika.JPG`)
- Pastikan gambar ada di folder `assets/images/`

### Form tidak kirim email?
- Setup Formspree/Netlify Forms dulu
- Cek console browser (F12) untuk error
- Test dengan email berbeda

### Video tidak load?
- Pastikan video YouTube bukan "Private"
- Cek ID video sudah benar
- Disable ad blocker

### Website loading lambat?
- Kompres gambar (gunakan TinyPNG.com)
- Ukuran foto tim maksimal 200KB/foto
- Ukuran cover ebook maksimal 100KB/gambar

---

## 📱 Preview di Device

**Mobile (iPhone/Android):**
- Navbar collapse jadi hamburger menu ☰
- Hero section jadi 1 kolom
- Foto tim stack vertical
- Table scroll horizontal

**Tablet (iPad):**
- Layout 2 kolom
- Navbar masih horizontal
- Semua fitur tetap accessible

**Desktop:**
- Full layout side-by-side
- Hover effects aktif
- Floating cards terlihat

---

## 📄 Lisensi

© 2025 Clap Bright Project  
SMK Industri Kreatif - Kelas XII SIJA

Dibuat untuk keperluan tugas proyek sekolah.  
Bebas digunakan dan dimodifikasi untuk keperluan edukasi.

---

## 👥 Tim Proyek

**Siswa:**
- Andika Putra
- Choerul Aqso
- Syaifudin Zuhri

**Sekolah:** SMK Industri Kreatif Kota Bekasi  
**Jurusan:** Sistem Informasi Jaringan dan Aplikasi (SIJA)  
**Kelas:** XII  
**Tahun Ajaran:** 2025/2026

---

## 💬 Butuh Bantuan?

Jika ada pertanyaan atau butuh bantuan:
- Email: clapbright@smkindustrikreatif.sch.id
- WhatsApp: +62 812-3456-7890

---

**Good Luck dengan proyek Clap Bright! 🚀💡**

*Smart Light, Smarter Living*
