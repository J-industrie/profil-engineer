// Semua data pribadi diisi di sini.
const PROFIL = {
  nama: "Jacky Gunawan Manurung",
  peran: "Field Service Instrument Engineer, Endress+Hauser",
  ringkas: "Saya menangani alat ukur level, flow, tekanan, dan suhu, dari pemasangan di lapangan sampai nilainya terbaca benar oleh operator.",

  // Taruh berkas foto di folder ini, lalu tulis namanya, misalnya "foto.jpg".
  // Kalau kosong, halaman tampil tanpa foto.
  foto: "foto.jpg",
  fotoKet: "Jacky Gunawan Manurung berjas biru di depan dinding Endress+Hauser, dengan deretan alat ukur dan peta Indonesia",

  bidang: [
    { label: "Industri", isi: ["Pembangkit listrik", "Pengolahan air dan air limbah"] },
    { label: "Keahlian khusus", isi: ["Kalibrasi", "Area Ex: gas dan debu"] },
    { label: "Kemampuan", isi: ["Manajemen proyek", "Kepemimpinan"] },
    { label: "Dasar ilmu", isi: ["Fisika", "Kimia"] }
  ],

  riwayat: [
    { judul: "Field Service Instrument Engineer", tempat: "Endress+Hauser", ket: "Wilayah Sumatera Utara" },
    { judul: "Asisten Laboratorium Elektronika", tempat: "Praktikum D3 Metrologi dan Instrumentasi", ket: "2018" },
    { judul: "Sarjana Sains (S.Si)", tempat: "Universitas Sumatera Utara", ket: "Pendidikan" }
  ],

  // Untuk menambah proyek, salin satu blok { ... } lalu ganti isinya.
  // Kosongkan jadi [] kalau mau menyembunyikan bagian ini.
  // sumber dan tautan boleh dihapus kalau tidak ada.
  proyek: [
    {
      judul: "Pengendalian hama lalat buah di kebun jeruk",
      tempat: "Desa Narigunung 1, Kabupaten Karo, 2021",
      masalah: "Lalat buah menyerang kebun jeruk warga.",
      tindakan: "Tim menerapkan gelombang ultrasonik dan perangkap Steiner yang dimodifikasi.",
      hasil: "Terbit sebagai artikel pengabdian masyarakat. Saya salah satu dari delapan penulis.",
      sumber: "Abdimas Talenta 6(2), 2021",
      tautan: "https://doi.org/10.32734/abdimastalenta.v6i2.6097"
    }
  ],

  // Kontak yang tautannya kosong tidak ditampilkan.
  // Email: "mailto:nama@contoh.com", WhatsApp: "https://wa.me/62..."
  kontak: [
    { jenis: "Email", teks: "jackygunawan112@gmail.com", tautan: "mailto:jackygunawan112@gmail.com" },
    { jenis: "WhatsApp", teks: "", tautan: "" },
    { jenis: "LinkedIn", teks: "", tautan: "" },
    { jenis: "GitHub", teks: "J-industrie", tautan: "https://github.com/J-industrie" }
  ]
};
