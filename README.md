# Secret Video Player

Aplikasi desktop untuk mengenkripsi dan menyimpan video pribadi dengan proteksi password.

## Fitur

- Akses dengan password dan enkripsi AES
- Upload dan enkripsi file video
- Penyimpanan video aman dengan direktori yang dapat disesuaikan
- Video player dalam aplikasi dengan kontrol standar
- Format file terenkripsi (.enc) untuk privasi maksimal
- Dukungan lintas platform (Windows, macOS, Linux)

## Teknologi

- Electron
- JavaScript (Vanilla)
- CryptoJS untuk enkripsi
- HTML5 Video Player

## Instalasi

1. Clone repository ini
```bash
git clone <repository-url>
cd "Secret Video Player"
```

2. Install dependencies
```bash
npm install
```

3. Jalankan aplikasi
```bash
npm start
```

## Build Executable

Untuk build executable production:

```bash
npm run build
```

Aplikasi hasil build akan berada di folder `dist/`.

## Cara Penggunaan

1. Jalankan aplikasi
2. Buat master password saat pertama kali membuka aplikasi
3. Upload video menggunakan tombol "Tambah Video"
4. Pilih lokasi penyimpanan via tombol "Storage" (opsional)
5. Klik video di inventory untuk memutar
6. Gunakan tombol "Lock" untuk mengamankan aplikasi

## Penyimpanan

Video dienkripsi dan disimpan sebagai file .enc. Lokasi default:
- Windows: `C:\Users\[Username]\AppData\Roaming\secret-video-player\encrypted_videos\`
- macOS: `~/Library/Application Support/secret-video-player/encrypted_videos/`
- Linux: `~/.config/secret-video-player/encrypted_videos/`

Anda dapat mengubah lokasi penyimpanan melalui tombol "Storage" di aplikasi.

## Keamanan

- Semua video dienkripsi menggunakan enkripsi AES-256
- Password di-hash menggunakan SHA-256
- Tidak ada data video plain text yang disimpan
- File dienkripsi sebelum disimpan ke disk

## Lisensi

MIT

## Author

Built with Electron
