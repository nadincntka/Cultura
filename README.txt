CULTURA — website photobooth
============================

CARA PAKAI
  Klik dua kali index.html (disarankan Chrome / Edge). Tidak perlu install apa pun.
  Untuk dipasang online, upload seluruh folder ini ke hosting statis gratis (Netlify, GitHub Pages, dll).
  Kamera di internet hanya jalan lewat https (hosting di atas sudah https).

FITUR
  - Retake per foto: klik foto di daftar → muncul ikon tempat sampah → klik lagi → foto dihapus,
    lalu ambil foto baru di posisi yang sama. Klik di luar daftar untuk membatalkan.
  - Download: foto (JPG) atau video (MP4/WebM). Di HP memakai menu Share (Save Image / Save Video).

FILE PENTING
  assets-data.js  → berisi SVG frame/ornamen yang ditanam supaya Download bisa jalan tanpa server.
                    Kalau kamu mengganti SVG di assets/svg/, buat ulang file ini (minta bantuan).
  script.js       → seluruh logika. Posisi slot frame: const FRAME.
