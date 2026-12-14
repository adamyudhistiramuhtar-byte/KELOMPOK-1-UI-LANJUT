# Inventaris konten dan persetujuan publikasi (#11)

Status: **dibuat 14 Desember 2026** pada Sprint 2. Dokumen ini bersumber dari data lokal yang
sudah ada di `src/data/mockPortfolio.js` dan kontrak di `docs/api-contract.md`. Data apa adanya
dijadwalkan sebagai nyata; kesenjangan (foto, screenshot, izin) dicatat sebagai **Belum
tersedia** dan tidak diarang.

## Aturan publikasi

- Hanya data yang tercatat di bawah dan memiliki izin publikasi yang jelas boleh ditampilkan.
- Kekurangan dicatat eksplisit (status `Belum tersedia`) dan tidak diisi placeholder yang
  mengklaim data telah disetujui.
- Tautan (GitHub/LinkedIn/email) hanya muncul bila ada di data dan diizinkan.

## Checklist enam anggota

| Anggota | Nama | Role | About | Skills | Foto | Portfolio items | Screenshot karya | Public links | Consent |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Adam | Adam Yudhistira Muhtar | Project Manager | Ada (`bio` pada data lokal) | Ada (`skills` pada data lokal) | Belum tersedia (placeholder inisial) | 1 item: "CommonGround Sprint & Delivery Plan" | Belum tersedia (3–5 item per anggota belum ada) | GitHub tersedia | Belum dicatat |
| Alexius | Alexius Prasta Nugraha | Frontend | Ada (`bio` pada data lokal) | Ada (`skills` pada data lokal) | Belum tersedia (placeholder inisial) | 2 item: "CommonGround SPA Shell & Routing", "Accessible Responsive Navbar" | Belum tersedia (3–5 item per anggota belum ada) | GitHub tersedia | Belum dicatat |
| Indra | Muhammad Indra | QA | Ada (`bio` pada data lokal) | Ada (`skills` pada data lokal) | Belum tersedia (placeholder inisial) | 1 item: "CommonGround Test Plan & QA Verification" | Belum tersedia (3–5 item per anggota belum ada) | GitHub tersedia | Belum dicatat |
| Marza | Marza | System Analyst | Ada (`bio` pada data lokal) | Ada (`skills` pada data lokal) | Belum tersedia (placeholder inisial) | 1 item: "CommonGround SRS & User Flow Specification" | Belum tersedia (3–5 item per anggota belum ada) | GitHub tersedia | Belum dicatat |
| Panji | Panji Laryan | Backend API | Ada (`bio` pada data lokal) | Ada (`skills` pada data lokal) | Belum tersedia (placeholder inisial) | 1 item: "Supabase Public Read Contract & RLS" | Belum tersedia (3–5 item per anggota belum ada) | GitHub tersedia | Belum dicatat |
| Sindi | Sindi Rahmawati | UI/UX | Ada (`bio` pada data lokal) | Ada (`skills` pada data lokal) | Belum tersedia (placeholder inisial) | 1 item: "CommonGround Editorial Design Tokens" | Belum tersedia (3–5 item per anggota belum ada) | GitHub tersedia | Belum dicatat |

Catatan:

- "Ada" berarti data sudah tersedia di sumber data lokal; "Belum tersedia" berarti tidak ada data
  yang bisa dimuat dan tidak boleh dianggap publikasi.
- Perlu isi: foto resmi, screenshot karya (3–5 per anggota), izin publikasi, dan status izin
  per anggota (email, LinkedIn, dan tautan lain).
- Anggota #16 (Direktori kontak) memakai data kontak dari inventaris ini; LinkedIn tidak ada
  di data.

## Perilaku saat konten belum tersedia

- Kartu anggota menampilkan placeholder inisial (bukan foto yang diklaim).
- Item portfolio tanpa `image_url` tidak menampilkan gambar; tautan eksternal hanya tampil bila
  tersedia di data (`external_url`).
- Detail proyek/members tetap dapat dibuka dari data yang ada; kesenjangan dicatat di sini dan
  ditindaklanjuti setelah data resmi tersedia.
