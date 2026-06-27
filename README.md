# Kalkulator PPh 21 TER + Slip Gaji

Hitung potongan **PPh 21 bulanan** karyawan dengan metode **Tarif Efektif Rata-rata (TER)** sesuai **PMK 168/2023** (berlaku sejak Januari 2024), lalu **cetak slip gaji** ke PDF — langsung di browser. Tanpa login, tanpa backend, tanpa internet. Satu file HTML.

## Apa ini
Alat untuk admin HR / pemilik UMKM yang wajib memotong PPh 21 karyawan tapi tidak mau bayar software payroll mahal (HRIS) untuk 2–10 orang.

Fitur:
- **Metode TER 2024** — masukkan gaji bruto + status PTKP → kategori TER (A/B/C) ditentukan otomatis → tarif efektif bulanan di-lookup dari tabel PMK 168/2023 → PPh 21 = bruto × TER.
- **8 status PTKP:** TK/0, TK/1, K/0 (TER A) · TK/2, TK/3, K/1, K/2 (TER B) · K/3 (TER C).
- **Potongan BPJS** opsional: Kesehatan 1%, JHT 2%, JP 1% (porsi karyawan).
- **Rincian langkah-demi-langkah** — bukan kotak hitam; tampil bruto, kategori TER, tarif, tiap potongan, take-home.
- **Cetak slip gaji** layout A5 lewat `window.print()` + CSS `@media print`. Tanpa library PDF.
- **Simpan otomatis** entri terakhir di browser (localStorage, satu slot).

## Untuk siapa
- Admin / pemilik usaha kecil (warung, toko retail, bengkel, koperasi) dengan <10 karyawan yang menggaji manual.
- Bendahara yang masih hitung PPh 21 pakai spreadsheet warisan (metode lama Pasal 17 bulanan) dan belum pindah ke TER.
- Buyer overlap dengan pengguna invoice generator yang sudah punya karyawan pertama.

## Kenapa TER, bukan kalkulator pajak biasa
Kalkulator gratis yang ada umumnya masih pakai tarif Pasal 17 atas PKP (metode sebelum 2024) — tanpa input PTKP, tanpa kategori TER, tanpa output slip. Sejak PMK 168/2023, pemotongan bulanan Jan–Nov **wajib** pakai TER. Salah metode = risiko sanksi DJP. Alat ini fokus tepat di situ.

## Cara pakai
1. Buka `index.html` di browser mana pun (klik dua kali — tidak perlu server).
2. Isi nama, status PTKP, gaji pokok + tunjangan, centang BPJS yang berlaku.
3. Klik **Hitung PPh 21** → muncul rincian + take-home.
4. Klik **Cetak Slip Gaji (PDF)** → di dialog cetak pilih "Save as PDF".

> Tip cetak rapi: set **Margin = Default/None** dan matikan "Headers and footers".

## Harga saran
- **Gratis** — hitung & cetak slip tanpa batas (traffic / lead magnet).
- **Rp 19.000** sekali bayar — "Slip Gaji Premium" (simpan banyak karyawan + cetak massal). Saat ini stub demo di localStorage; pembayaran asli belum terhubung.

## Batasan jujur
- **Masa Pajak Desember tidak dicakup.** Desember dihitung ulang dengan tarif Pasal 17 atas penghasilan setahun (PPh setahun − yang sudah dipotong Jan–Nov). Alat ini hanya untuk masa Jan–Nov (TER bulanan).
- Tabel TER **di-hardcode** dari Lampiran PMK 168/2023. Jika DJP terbitkan PMK baru, tabel harus diperbarui manual.
- Hanya menghitung pemotongan bulanan standar. Tidak menangani: pegawai tidak tetap/harian, THR digabung di masa khusus, pesangon, atau penghasilan tidak teratur yang dianualisasi.
- Tidak ada multi-karyawan persisten (satu slot localStorage). Premium-nya stub.
- **Bukan nasihat pajak resmi** — verifikasi angka final dengan bukti potong / DJP sebelum setor.
