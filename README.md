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

