# ANDRA AI CREATIVE STUDIO PREMIUM

Starter project untuk aplikasi AI kreatif Android + PC + APK.

## Stack
- React + Vite
- Firebase Authentication / Firestore / Storage / Functions
- Capacitor Android
- GitHub Actions (web build dan APK debug)

## Menjalankan lokal
1. Install Node.js 22.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi konfigurasi Firebase Web App.
4. Jalankan:
   ```bash
   npm ci
   npm run dev
   ```

## Firebase
1. Buat project di Firebase Console.
2. Aktifkan Authentication (Email/Password), Firestore, Storage dan Functions.
3. Salin konfigurasi Web App ke `.env.local`.
4. Deploy rules: `firebase deploy --only firestore:rules,storage`.
5. Deploy functions: `cd functions && npm install`, lalu `firebase deploy --only functions`.

## Android APK
Workflow GitHub Actions `ANDRA AI Studio Android APK` menghasilkan **debug APK** sebagai artifact. Untuk distribusi publik diperlukan signing key dan workflow release terpisah.

## Status AI
UI dan endpoint callable sudah disiapkan sebagai kerangka. Generasi gambar/video/motion/produk/voice belum aktif sampai provider API yang sesuai diintegrasikan pada Firebase Functions. Jangan memasukkan API secret ke frontend atau GitHub.

## Keamanan
- Firestore rules adalah baseline dan perlu ditinjau sebelum produksi.
- Admin memakai Firebase custom claims; klaim admin harus diberikan dari lingkungan tepercaya.
- Tambahkan verifikasi App Check, rate limit, validasi file, biaya/kuota, serta kebijakan privasi sebelum rilis.
