# Portfolio Prasetya Riski Wa'afan

Website portofolio pribadi modern untuk **Prasetya Riski Wa'afan**, mahasiswa Teknik Informatika Universitas Muhammadiyah Ponorogo yang memiliki minat pada **Frontend Web Development**, **UI/UX Design**, dan pembuatan website responsif.

Proyek ini dibuat sebagai website statis yang ringan, cepat, mudah dipahami, dan cocok dikembangkan oleh pemula. Website tidak menggunakan Laravel, React, Next.js, database, atau fitur CRUD.

## Fitur

- Desain single page modern, minimalis, bersih, dan responsif.
- Section lengkap: Hero, About, Skills, Projects, Certificates, Experience, Contact, dan Footer.
- Navbar responsif dengan hamburger menu pada tampilan mobile.
- Smooth scroll untuk navigasi antarbagian halaman.
- Dark mode menggunakan JavaScript dan `localStorage`.
- Filter proyek sederhana menggunakan Vanilla JavaScript.
- Form kontak statis dengan validasi sederhana.
- Tombol back to top.
- Animasi ringan pada card, tombol, dan elemen halaman.

## Teknologi

- Vite
- HTML
- Tailwind CSS
- Vanilla JavaScript

## Struktur Folder

```text
portfolio-prasetya-riski-waafan/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── input.css
    └── main.js
```

## Cara Menjalankan Proyek

Pastikan Node.js dan npm sudah terpasang di komputer.

### 1. Masuk ke folder proyek

```bash
cd portfolio-prasetya-riski-waafan
```

### 2. Instal dependency

```bash
npm install
```

### 3. Jalankan development server

```bash
npm run dev
```

Setelah perintah dijalankan, buka alamat lokal yang ditampilkan di terminal, biasanya:

```text
http://localhost:5173
```

## Cara Build

Untuk membuat versi produksi, jalankan:

```bash
npm run build
```

Hasil build akan tersedia di folder:

```text
dist/
```

Untuk melihat hasil build secara lokal, jalankan:

```bash
npm run preview
```

## Deploy ke Netlify

1. Jalankan `npm run build`.
2. Masuk ke akun Netlify.
3. Pilih menu **Add new site**.
4. Upload folder `dist`, atau hubungkan repository GitHub.
5. Jika menggunakan repository GitHub, gunakan konfigurasi berikut:
   - Build command: `npm run build`
   - Publish directory: `dist`

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub.
2. Upload semua file proyek ke repository.
3. Jalankan perintah berikut:

```bash
npm install
npm run build
```

4. Gunakan folder `dist` sebagai output deployment.
5. Alternatif paling mudah adalah menggunakan layanan seperti Netlify atau Vercel untuk membaca repository dan melakukan build otomatis.

## Bagian yang Perlu Diganti

Beberapa data masih berupa placeholder dan dapat diganti sesuai kebutuhan:

- Link GitHub
- Link LinkedIn
- Link Instagram
- Email
- Link Live Demo
- Link repository GitHub proyek
- Data sertifikat
- Deskripsi proyek

## Catatan Pengembangan

Kode disusun agar mudah dibaca dan dipelajari. Komentar hanya diberikan pada bagian yang diperlukan, sehingga struktur proyek tetap rapi tanpa membuat kode menjadi terlalu padat.
