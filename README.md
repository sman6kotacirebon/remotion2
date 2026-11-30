# Remotion Kinetic Mograph — PeaceOut

Project Remotion siap pakai untuk membuat video *kinetic typography & UI motion graphics* dengan nuansa galau/melankolis.

## Cara Menjalankan di GitHub Codespaces / Lokal

1. **Upload lagu MP3** kamu ke dalam folder `public/` dan beri nama **`PeaceOut.mp3`**.
   *(Catatan: Jika belum ada file `PeaceOut.mp3`, hapus atau beri komentar baris `<Audio src={staticFile('PeaceOut.mp3')} />` di `src/PeaceOutMograph.tsx` agar tidak error saat preview).*
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Buka Remotion Studio (Preview Interaktif di Browser):**
   ```bash
   npm run dev
   ```
4. **Render menjadi Video MP4:**
   ```bash
   npm run build
   ```
   Hasil video akan otomatis tersimpan di **`out/peaceout.mp4`**.
