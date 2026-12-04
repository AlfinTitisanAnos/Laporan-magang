# Website Laporan Magang Industri — FIFGROUP

Website statis untuk mendokumentasikan pengalaman magang Alfin dan Bahtra di PT Federal International Finance (FIFGROUP). Website memuat beranda, laporan masing-masing peserta, aktivitas harian, dokumentasi foto, serta profil perusahaan.

Project ini dibuat menggunakan **HTML5, CSS3, dan JavaScript murni (Vanilla JavaScript)**. Website dapat dijalankan secara lokal melalui Visual Studio Code dan ekstensi Live Server. Project tidak memerlukan PHP, framework, Node.js, maupun database MySQL untuk menjalankan halaman yang tersedia.

---

## 1. Daftar Isi

- [Gambaran Project](#2-gambaran-project)
- [Teknologi](#3-teknologi-yang-digunakan)
- [Struktur Folder dan File](#4-struktur-folder-dan-file)
- [Fungsi Setiap Halaman](#5-fungsi-setiap-halaman)
- [Fitur Website](#6-fitur-website)
- [Cara Menjalankan Website](#7-cara-menjalankan-website)
- [Cara Mengubah Konten](#8-cara-mengubah-konten)
- [Cara Menambahkan Dokumentasi Foto](#9-cara-menambahkan-dokumentasi-foto)
- [Cara Mengubah Daily Activity](#10-cara-mengubah-daily-activity)
- [Cara Mengubah Informasi Perusahaan](#11-cara-mengubah-informasi-perusahaan)
- [Penjelasan CSS dan JavaScript](#12-penjelasan-file-css-dan-javascript)
- [Pemecahan Masalah](#13-pemecahan-masalah)
- [Privasi dan Keamanan Data](#14-privasi-dan-keamanan-data)
- [Sumber Informasi Perusahaan](#15-sumber-informasi-perusahaan)

---

## 2. Gambaran Project

Website ini dibuat sebagai media laporan dan dokumentasi kegiatan magang industri siswa SMKN 20 Jakarta. Pengunjung dapat memilih laporan peserta magang, melihat aktivitas harian, membuka foto dokumentasi, dan membaca informasi mengenai FIFGROUP.

### Halaman utama

| Halaman | Lokasi file | Keterangan |
|---|---|---|
| Beranda | `index.html` | Halaman awal, navigasi ke laporan Alfin dan Bahtra, serta bagian pengetahuan selama magang. |
| Laporan Alfin | `alfin/index.html` | Profil peserta, daily activity, dokumentasi foto, dan bagian tentang Alfin. |
| Laporan Bahtra | `teman/index.html` | Profil peserta, daily activity, dokumentasi foto, dan bagian tentang Bahtra. Folder `teman` dipertahankan sebagai nama folder project yang sudah digunakan. |
| Profil Perusahaan | `perusahaan/index.html` | Informasi FIFGROUP, biodata perusahaan, layanan, sejarah, lokasi, visi-misi, dan referensi. |

---

## 3. Teknologi yang Digunakan

- **HTML5** — menyusun struktur dan konten setiap halaman.
- **CSS3** — mengatur layout, warna, tipografi, responsivitas, tema, efek visual, dan animasi.
- **Vanilla JavaScript** — mengatur interaksi halaman, data aktivitas, modal pengetahuan, tema, zoom, galeri, dan navigasi.
- **Google Maps / tautan eksternal** — digunakan sebagai akses informasi lokasi jika tersedia pada halaman perusahaan.
- **Local Storage dan Session Storage browser** — digunakan untuk menyimpan preferensi tampilan tertentu, bukan sebagai database laporan.

Tidak ada proses build atau instalasi package yang diperlukan untuk menjalankan website.

---

## 4. Struktur Folder dan File

Berikut struktur project berdasarkan file yang tersedia:

```text
Laporan magang/
│
├── README.md
│   └── Dokumentasi project dan panduan pengelolaan website.
│
├── index.html
│   └── Halaman beranda utama.
│
├── alfin/
│   ├── index.html
│   │   └── Halaman laporan magang Alfin.
│   └── assets/
│       └── images/
│           ├── profile/
│           │   └── alfin.jpeg
│           └── dokumentasi/
│               ├── alfin-dokumentasi-01.jpeg
│               ├── alfin-dokumentasi-02.jpeg
│               └── alfin-dokumentasi-03.jpeg
│
├── teman/
│   ├── index.html
│   │   └── Halaman laporan magang Bahtra.
│   └── assets/
│       └── images/
│           ├── profile/
│           │   └── bahtra.jpeg
│           └── dokumentasi/
│               ├── bahtra-dokumentasi-01.jpeg
│               ├── bahtra-dokumentasi-02.jpeg
│               └── bahtra-dokumentasi-03.jpeg
│
├── perusahaan/
│   └── index.html
│       └── Halaman profil perusahaan FIFGROUP.
│
├── assets/
│   └── images/
│       ├── dokumentasi/
│       │   ├── foto-1-komputer-administrasi.jpeg
│       │   ├── foto-2-dokumen-perusahaan.jpeg
│       │   └── foto-3-bersama-rekan-magang.jpeg
│       ├── profile/
│       │   └── Folder aset profil umum (saat ini tidak berisi file pada arsip).
│       ├── fif-head-office.png
│       │   └── Gambar gedung kantor pusat FIFGROUP.
│       └── logo-fif-group.jpg
│           └── Logo yang digunakan pada header halaman.
│
├── css/
│   ├── style.css
│   │   └── Gaya umum beranda, halaman peserta, komponen interaktif, dan animasi.
│   └── company.css
│       └── Gaya khusus halaman profil perusahaan.
│
└── js/
    └── script.js
        └── Logika interaksi, data aktivitas, tema, modal, galeri, zoom,
            animasi reveal, dan transisi navigasi.
```

### Catatan penataan folder

1. Folder `alfin/assets/images/` berisi foto profil dan dokumentasi khusus Alfin.
2. Folder `teman/assets/images/` berisi foto profil dan dokumentasi khusus Bahtra. Nama folder `teman` tidak diubah agar seluruh alamat file yang sudah digunakan tetap berjalan.
3. Folder `assets/images/` di root menyimpan aset bersama seperti logo dan foto kantor pusat. Tiga foto di `assets/images/dokumentasi/` juga disimpan sebagai aset dokumentasi umum; galeri peserta saat ini menggunakan foto pada folder masing-masing.
4. File `company.css` hanya ditambahkan pada halaman perusahaan, sedangkan `style.css` digunakan oleh beranda dan halaman peserta serta menjadi stylesheet dasar halaman perusahaan.
5. Seluruh alamat gambar dan file CSS/JavaScript menggunakan path relatif. Jika memindahkan file HTML atau folder, periksa kembali path tersebut.

---

## 5. Fungsi Setiap Halaman

### 5.1 Beranda — `index.html`

Beranda merupakan pintu masuk website. Halaman ini berisi:

- Header dan navigasi utama.
- Identitas website laporan magang.
- Kartu menuju laporan Alfin.
- Kartu menuju laporan Bahtra.
- Bagian **“Apa yang Kami Pelajari?”** yang memuat enam topik pengetahuan magang.
- Dialog/modal untuk membaca uraian setiap topik dengan lebih jelas.

Enam topik pengetahuan yang ditampilkan:

1. Layanan pembiayaan FIFGROUP.
2. Pengelolaan data konsumen.
3. Proses Roya Fidusia.
4. Pengiriman aplikasi kepada kolektor.
5. Pemisahan berkas fisik fidusia.
6. Input data berdasarkan berkas BPKB motor.

### 5.2 Laporan Alfin — `alfin/index.html`

Halaman ini menampilkan identitas dan laporan kegiatan Alfin, meliputi:

- Profil/foto Alfin.
- Bagian aktivitas atau Daily Activity.
- Kolom pencarian aktivitas.
- Galeri dokumentasi.
- Pratinjau foto melalui lightbox.
- Bagian “Tentang Saya”.

### 5.3 Laporan Bahtra — `teman/index.html`

Halaman ini memiliki susunan fitur yang serupa dengan laporan Alfin, tetapi konten profil, foto, dan aktivitasnya ditujukan untuk Bahtra.

### 5.4 Profil Perusahaan — `perusahaan/index.html`

Halaman ini berisi informasi FIFGROUP, di antaranya:

- Ringkasan perusahaan.
- Biodata atau informasi umum perusahaan.
- Layanan dan lini bisnis.
- Sejarah perusahaan.
- Lokasi kantor pusat.
- Visi dan misi.
- Daftar sumber/referensi informasi.

Tampilan halaman perusahaan menggunakan `style.css` dan `company.css`.

---

## 6. Fitur Website

### 6.1 Navigasi antarhalaman

Pengunjung dapat berpindah dari beranda ke laporan Alfin, laporan Bahtra, dan profil perusahaan melalui tautan navigasi atau kartu yang tersedia.

### 6.2 Tema terang dan gelap

Tombol tema tersedia pada header halaman. Pilihan tema disimpan melalui `localStorage` dengan key:

```text
magang-color-theme
```

Nilai tema yang digunakan adalah `light` atau `dark`. Jika penyimpanan browser tidak tersedia, halaman tetap dapat digunakan, tetapi preferensi tema mungkin tidak tersimpan.

### 6.3 Zoom halaman

Kontrol zoom halaman dibuat melalui JavaScript. Rentang yang tersedia adalah 80% sampai 150%, dengan kenaikan atau penurunan 10%. Preferensi zoom halaman disimpan sementara menggunakan `sessionStorage` dengan key:

```text
magang-site-zoom
```

Karena menggunakan `sessionStorage`, pengaturan ini berlaku dalam sesi tab browser dan bukan penyimpanan permanen data laporan.

### 6.4 Modal pengetahuan magang

Keenam kartu pengetahuan pada beranda dapat dibuka untuk menampilkan uraian lebih lengkap. Modal mendukung tombol tutup, klik pada area backdrop, dan tombol `Escape`.

### 6.5 Galeri dokumentasi dan lightbox

Foto dokumentasi dapat dibuka dalam tampilan lebih besar. Lightbox menyediakan:

- Tombol tutup.
- Zoom foto dari 50% sampai 300%.
- Tombol reset zoom.
- Penutupan melalui klik area luar foto.
- Penutupan menggunakan tombol `Escape`.

### 6.6 Animasi dan efek visual

Website menggunakan efek typewriter pada teks pembuka dan pengenalan, wave pada judul terpilih, scroll reveal bertahap pada teks dan kartu, efek hover pada kartu, serta transisi gelombang air pada navigasi tertentu dari beranda menuju halaman profil. Efek gerak memperhatikan preferensi `prefers-reduced-motion` pada perangkat pengguna.

### 6.7 Pencarian Daily Activity

Kolom pencarian pada halaman peserta menyaring aktivitas berdasarkan tanggal, judul aktivitas, deskripsi, dan hasil kegiatan.

---

## 7. Cara Menjalankan Website

### Persiapan

- Komputer/laptop dengan browser modern seperti Google Chrome, Microsoft Edge, atau Firefox.
- Visual Studio Code.
- Ekstensi **Live Server** pada VS Code.

### Langkah menjalankan

1. Ekstrak ZIP project ke folder yang mudah ditemukan.
2. Buka Visual Studio Code.
3. Pilih **File → Open Folder**.
4. Pilih folder utama `Laporan magang`, yaitu folder yang berisi `index.html`, `css`, `js`, dan `README.md`.
5. Pastikan ekstensi Live Server sudah terpasang dan aktif.
6. Buka file `index.html` yang berada langsung di folder utama.
7. Klik kanan pada file tersebut.
8. Pilih **Open with Live Server**.
9. Browser akan membuka website melalui alamat lokal, biasanya berupa `http://127.0.0.1:5500/` atau port lain yang dipilih Live Server.

**Penting:** Jalankan Live Server dari `index.html` di folder utama, bukan dari `alfin/index.html`, `teman/index.html`, atau `perusahaan/index.html`, agar halaman awal website adalah beranda.

### Menjalankan tanpa Live Server

Beberapa browser dapat membuka file HTML secara langsung, tetapi Live Server lebih disarankan karena menyediakan server lokal dan membantu menghindari masalah path atau perilaku browser pada skema `file://`.

---

## 8. Cara Mengubah Konten

| Konten yang ingin diubah | File/folder yang perlu diperiksa |
|---|---|
| Judul, deskripsi, dan kartu beranda | `index.html` |
| Isi modal enam pengetahuan magang | `index.html` (konten modal) dan `js/script.js` (perilaku modal) |
| Profil Alfin | `alfin/index.html` |
| Profil Bahtra | `teman/index.html` |
| Data Daily Activity | `js/script.js` pada bagian `activityTasks` dan `activityPhases` |
| Foto profil Alfin | `alfin/assets/images/profile/alfin.jpeg` dan pemanggilan gambarnya di `alfin/index.html` |
| Foto profil Bahtra | `teman/assets/images/profile/bahtra.jpeg` dan pemanggilan gambarnya di `teman/index.html` |
| Galeri Alfin | `alfin/index.html` dan `alfin/assets/images/dokumentasi/` |
| Galeri Bahtra | `teman/index.html` dan `teman/assets/images/dokumentasi/` |
| Informasi FIFGROUP | `perusahaan/index.html` |
| Tampilan umum dan animasi | `css/style.css` |
| Tampilan khusus perusahaan | `css/company.css` |
| Perilaku interaktif website | `js/script.js` |

Simpan salinan project sebelum melakukan perubahan besar. Setelah mengedit, muat ulang browser dan periksa Console pada Developer Tools jika ada bagian yang tidak berfungsi.

---

## 9. Cara Menambahkan Dokumentasi Foto

### Menambahkan foto Alfin

1. Siapkan foto yang akan ditambahkan.
2. Salin foto ke `alfin/assets/images/dokumentasi/`.
3. Gunakan nama file yang mudah dikenali, misalnya `alfin-dokumentasi-04.jpeg`.
4. Buka `alfin/index.html`.
5. Salin pola elemen foto galeri yang sudah ada, kemudian sesuaikan `src`, `data-full`, dan teks `alt`.

Contoh pola (sesuaikan dengan struktur elemen galeri yang sudah ada di halaman):

```html
<button class="gallery-item" type="button"
        data-full="assets/images/dokumentasi/alfin-dokumentasi-04.jpeg">
    <img src="assets/images/dokumentasi/alfin-dokumentasi-04.jpeg"
         alt="Dokumentasi kegiatan magang Alfin">
</button>
```

### Menambahkan foto Bahtra

Lakukan langkah yang sama, tetapi simpan foto di:

```text
teman/assets/images/dokumentasi/
```

Kemudian tambahkan elemen galeri pada `teman/index.html` dengan path yang sesuai, misalnya:

```html
assets/images/dokumentasi/bahtra-dokumentasi-04.jpeg
```

### Hal yang perlu diperhatikan

- Gunakan foto yang memang boleh dipublikasikan.
- Jangan unggah foto dokumen yang menampilkan data pribadi konsumen.
- Tulis `alt` yang menjelaskan isi foto secara singkat.
- Pastikan nama file dan huruf besar/kecil pada path sama persis.
- Jika gambar tidak muncul, periksa kembali lokasi file dan alamat `src` serta `data-full`.

---

## 10. Cara Mengubah Daily Activity

Data aktivitas dikelola di `js/script.js`. Pada bagian awal file terdapat dua kelompok data utama:

- `activityTasks`: daftar jenis pekerjaan, uraian, dan hasil pembelajaran untuk masing-masing peserta.
- `activityPhases`: tahapan pembelajaran/pekerjaan yang digunakan untuk menyusun uraian aktivitas.

Data untuk Alfin menggunakan key `alfin`, sedangkan data Bahtra menggunakan key `teman` karena halaman Bahtra memiliki atribut person tersebut dan foldernya bernama `teman`.

### Format aktivitas

Setiap tugas pada `activityTasks` menggunakan tiga nilai:

```javascript
[
    "Nama aktivitas",
    "Deskripsi aktivitas",
    "Hasil atau pembelajaran"
]
```

Contoh ilustrasi format:

```javascript
[
    "Pemeriksaan kelengkapan dokumen",
    "Mempelajari pemeriksaan dokumen sesuai arahan pembimbing.",
    "Memahami pentingnya kelengkapan dan ketelitian dokumen."
]
```

### Bagaimana tanggal dan daftar aktivitas dibuat?

File JavaScript membentuk tanggal hari kerja secara otomatis untuk rentang **1 Oktober 2026 sampai 30 November 2026**, dengan hari Minggu dilewati. Tugas dan tahapan pada `activityTasks` serta `activityPhases` kemudian digabungkan melalui fungsi `createActivityEntries()` dan dipasangkan dengan daftar tanggal tersebut.

Artinya, daftar aktivitas yang tampil bukan daftar tanggal yang ditulis satu per satu pada HTML. Jika rentang tanggal atau jumlah aktivitas diubah, periksa juga logika `activityDates`, `activityPhases`, dan pemeriksaan jumlah entri agar jumlah aktivitas sesuai dengan jumlah tanggal yang dihasilkan.

**Catatan penting:** Sesuaikan isi aktivitas dengan kegiatan yang benar-benar dilakukan dan catatan magang yang sudah diverifikasi. Jangan menganggap aktivitas hasil template sebagai bukti bahwa suatu tindakan operasional telah berhasil dilakukan. Hindari mencantumkan data pribadi konsumen.

---

## 11. Cara Mengubah Informasi Perusahaan

Informasi FIFGROUP berada di:

```text
perusahaan/index.html
```

Saat memperbarui informasi:

1. Periksa informasi melalui website atau dokumen resmi perusahaan.
2. Perbarui bagian yang sesuai, seperti ringkasan, biodata, layanan, sejarah, lokasi, visi-misi, atau sumber.
3. Sertakan tautan referensi yang dapat dibuka.
4. Cantumkan tahun/periode untuk data yang dapat berubah, seperti jumlah jaringan kantor atau informasi operasional.
5. Jangan membuat atau mengubah rumusan visi-misi seolah-olah merupakan pernyataan resmi jika sumbernya belum ditemukan.
6. Bedakan alamat kantor pusat dari lokasi kantor/cabang tempat peserta melaksanakan magang.

Gambar kantor pusat dan logo bersama berada di `assets/images/`.

---

## 12. Penjelasan File CSS dan JavaScript

### `css/style.css`

Stylesheet utama yang digunakan lintas halaman. File ini mengatur tampilan dasar website, header, navigasi, hero, kartu, bagian laporan peserta, galeri, modal, kontrol zoom, tema terang/gelap, responsivitas, serta animasi dan transisi.

### `css/company.css`

Stylesheet tambahan untuk halaman profil perusahaan. File ini mengatur komponen dan layout khusus halaman FIFGROUP agar tidak seluruh aturan perusahaan bercampur dengan stylesheet utama.

### `js/script.js`

File JavaScript utama. Berdasarkan implementasi project, file ini menangani:

- Penyusunan data dan tampilan Daily Activity.
- Pencarian aktivitas.
- Pergantian tema terang/gelap dan penyimpanan preferensi tema.
- Kontrol zoom halaman.
- Modal pengetahuan pada beranda.
- Animasi reveal dan pengamatan elemen saat halaman digulir.
- Loading screen bergaya futuristik tanpa teks, diikuti animasi huruf setelah loading selesai pada halaman beranda, Alfin, Bahtra, dan FIFGROUP.
- Interaksi navigasi dan transisi halaman.
- Galeri dokumentasi dan lightbox.
- Zoom foto pada lightbox.
- Interaksi tambahan pada bagian halaman yang memiliki elemen terkait.

Jika mengubah ID elemen HTML yang digunakan oleh JavaScript, perbarui juga selector terkait di `script.js`. Perubahan nama class juga perlu diperiksa karena CSS dan JavaScript dapat menggunakan class tersebut sebagai selector.

---

## 13. Pemecahan Masalah

### Website tidak terbuka melalui Live Server

- Pastikan folder yang dibuka di VS Code adalah folder utama `Laporan magang`.
- Pastikan ekstensi Live Server terpasang dan aktif.
- Klik kanan `index.html` utama lalu pilih **Open with Live Server**.
- Periksa apakah port Live Server sudah digunakan aplikasi lain.

### CSS tidak diterapkan

- Pastikan file `css/style.css` dan `css/company.css` tidak dipindahkan atau diubah namanya.
- Periksa path stylesheet pada masing-masing HTML.
- Lakukan hard refresh browser (`Ctrl + Shift + R`).

### JavaScript atau fitur interaktif tidak berfungsi

- Pastikan `js/script.js` masih ada.
- Periksa path script pada HTML. Halaman utama memakai `js/script.js`, sedangkan halaman di subfolder memakai `../js/script.js`.
- Buka Developer Tools browser (`F12`) lalu periksa tab **Console** untuk melihat pesan error.
- Pastikan ID dan class elemen HTML yang dipakai JavaScript tidak berubah tanpa memperbarui selector.

### Foto tidak tampil

- Periksa lokasi foto di folder aset.
- Periksa path relatif dari file HTML yang memanggil foto.
- Pastikan ejaan nama file dan ekstensi benar (`.jpeg`, `.jpg`, atau `.png`).
- Perhatikan bahwa halaman di dalam subfolder memiliki path relatif yang berbeda dari beranda.

### Preferensi tema atau zoom tidak tersimpan

Tema menggunakan `localStorage`, sedangkan zoom halaman menggunakan `sessionStorage`. Pengaturan browser tertentu atau mode privat dapat membatasi penyimpanan. Fitur utama website tetap dapat dibuka tanpa preferensi tersebut.

---

## 14. Privasi dan Keamanan Data

Website ini merupakan website laporan statis. Jangan memasukkan atau mempublikasikan:

- Nama lengkap, alamat, nomor telepon, atau identitas konsumen.
- Nomor kontrak atau nomor aplikasi konsumen.
- Nomor BPKB, nomor rangka, atau nomor mesin kendaraan.
- Foto dokumen internal yang memuat informasi rahasia.
- Kredensial, password, atau informasi akses sistem perusahaan.

Gunakan foto dan materi yang telah mendapat izin untuk ditampilkan dalam laporan. Penjelasan kegiatan harus bersifat umum dan tidak membocorkan prosedur internal yang bersifat rahasia.

---

## 15. Sumber Informasi Perusahaan

Untuk memperbarui informasi FIFGROUP, gunakan sumber resmi dan periksa kembali apakah tautan serta informasinya masih berlaku:

- [Website resmi FIFGROUP](https://fifgroup.co.id/)
- [Informasi Umum FIFGROUP](https://fifgroup.co.id/informasi-umum)
- [Profil FIFGROUP di Astra](https://www.astra.co.id/business/financial-services/fifgroup)
- [Portofolio Jasa Keuangan Astra](https://www.astra.co.id/business/financial-services)
- [Direktori Cabang FIFGROUP](https://www.fifgroup.co.id/cabang-fifgroup?from=FOOTER)

Sumber-sumber tersebut merupakan rujukan untuk pemeriksaan dan pembaruan informasi. Pastikan setiap pernyataan pada halaman perusahaan sesuai dengan isi sumber yang dirujuk dan periode penerbitannya.

---

## 16. Catatan Pengembangan

- Project berjalan sebagai website statis dan tidak memerlukan database MySQL.
- Konten halaman disimpan pada file HTML, CSS, dan JavaScript.
- Folder `teman` merupakan folder halaman Bahtra dan sengaja dipertahankan untuk menjaga kompatibilitas path.
- Data aktivitas dirangkai secara dinamis oleh JavaScript berdasarkan data tugas, tahapan, dan tanggal yang ditentukan dalam script.
- Preferensi tema disimpan pada browser; data tersebut bukan data akun atau penyimpanan server.
- Sebelum mengubah struktur folder, periksa seluruh path relatif pada file HTML, CSS, dan JavaScript.

**Dibuat untuk dokumentasi kegiatan magang industri — SMKN 20 Jakarta.**
