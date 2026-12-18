# PixelLab - Aplikasi Pengolahan Citra Berbasis Web

Aplikasi pengolahan citra digital yang berjalan sepenuhnya di browser (HTML, CSS, JavaScript murni, tanpa library dan tanpa backend). Semua algoritma ditulis manual dengan Canvas API.

## Fitur
- **Konversi warna:** RGB ke Grayscale, Biner (thresholding), HSV, YCbCr
- **Operasi piksel:** aritmetika (tambah, kurang, kali, bagi), logika (AND, OR, NOT, XOR), intensitas (brightness, contrast, negative), ambang (global dan adaptive)
- **Histogram:** grayscale, RGB, normalisasi, matching (specification), stretching
- **Transformasi geometri:** translasi, rotasi, scaling, flipping
- **Morfologi citra:** erosion, dilation, opening, closing dengan structuring element (Square, Rectangle, Cross, Diamond, Line; 3x3, 5x5, 7x7)
- **Bonus pemampatan:** DCT + kuantisasi (lossy) dibandingkan dengan RLE dan Huffman (lossless)

## Struktur proyek
```
pixellab/
├── index.html        # kerangka halaman
├── css/style.css     # tampilan (tema biru tua ala Persona 5)
├── js/imageproc.js   # algoritma pengolahan citra
├── js/app.js         # antarmuka, menu, dan penampil hasil
├── .nojekyll
└── README.md
```

## Menjalankan di komputer
Buka `index.html` langsung di browser, atau jalankan server lokal:
```
python -m http.server 8000
```
lalu buka http://localhost:8000. (Font memerlukan koneksi internet.)

## Mengunggah ke GitHub dan mengaktifkan GitHub Pages
```
git init
git add .
git commit -m "PixelLab: aplikasi pengolahan citra"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```
Di GitHub: **Settings > Pages > Build and deployment > Source: Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu **Save**. Situs akan tersedia di `https://USERNAME.github.io/NAMA-REPO/`.

## Cara pakai
Pilih menu di halaman utama (klik, atau gunakan tombol panah, Enter, dan Esc). Di menu INPUT unggah Citra A dan Citra B, atau pakai gambar contoh. Operasi aritmetika, logika (kecuali NOT), dan histogram matching membutuhkan Citra B.

