const tanya = " Simpulan yang paling tepat adalah ...";
const buat = (no, soal, [a, b, c, d, e], kunci) => ({
  no, level: 1, soal: soal + tanya, pilihan: { a, b, c, d, e }, kunci,
  pembahasan: "Pembahasan menyusul.", cara_cepat: "",
});

export default [
  buat(1, "Semua aparatur sipil negara yang bertugas di bagian pelayanan publik wajib mengikuti pelatihan komunikasi efektif. Sebagian peserta pelatihan komunikasi efektif tahun ini berasal dari instansi daerah.", [
    "Semua aparatur sipil negara berasal dari instansi daerah.",
    "Sebagian aparatur sipil negara yang bertugas di bagian pelayanan publik berasal dari instansi daerah.",
    "Semua peserta pelatihan komunikasi efektif adalah aparatur sipil negara pelayanan publik.",
    "Sebagian peserta pelatihan komunikasi efektif tahun ini tidak wajib mengikuti pelatihan.",
    "Tidak dapat ditarik simpulan yang pasti mengenai asal instansi aparatur sipil negara pelayanan publik.",
  ], "e"),
  buat(2, "Jika anggaran pemeliharaan infrastruktur daerah disetujui tepat waktu, maka proyek perbaikan jalan provinsi dapat dimulai pada awal kuartal kedua. Namun, pada kenyataannya, proyek perbaikan jalan provinsi belum dapat dimulai hingga pertengahan kuartal kedua.", [
    "Anggaran pemeliharaan infrastruktur daerah disetujui tepat waktu, tetapi pengerjaannya terhambat cuaca.",
    "Jika proyek perbaikan jalan provinsi belum dimulai, maka anggaran infrastruktur pasti dipangkas.",
    "Anggaran pemeliharaan infrastruktur daerah tidak disetujui tepat waktu.",
    "Sebagian proyek perbaikan jalan provinsi tetap berjalan tanpa menunggu persetujuan anggaran.",
    "Tidak dapat ditarik simpulan mengenai status persetujuan anggaran pemeliharaan infrastruktur daerah.",
  ], "c"),
  buat(3, "Jika seluruh berkas verifikasi kepegawaian telah diunggah ke portal nasional, maka surat keputusan pengangkatan akan diterbitkan minggu ini. Sementara itu, penerbitan surat keputusan pengangkatan minggu ini menjadi syarat mutlak bagi pencairan tunjangan fungsional bulan depan. Faktanya, tunjangan fungsional bulan depan dipastikan tidak dapat dicairkan.", [
    "Surat keputusan pengangkatan tetap diterbitkan minggu ini meskipun tunjangan tidak cair.",
    "Sebagian berkas verifikasi kepegawaian sudah diunggah ke portal nasional, tetapi sistem sedang gangguan.",
    "Jika tunjangan fungsional tidak cair, maka seluruh berkas verifikasi kepegawaian belum diverifikasi atasan.",
    "Seluruh berkas verifikasi kepegawaian belum diunggah ke portal nasional.",
    "Tidak dapat ditarik simpulan yang pasti mengenai kelengkapan unggahan berkas di portal nasional.",
  ], "e"),
  buat(4, "Pemerintah daerah akan menyalurkan bantuan dana darurat bencana atau melakukan relokasi warga secara bertahap apabila status siaga darurat ditetapkan oleh gubernur. Pada rapat evaluasi pagi ini, gubernur resmi menetapkan status siaga darurat, namun pemerintah daerah dipastikan tidak melakukan relokasi warga secara bertahap karena keterbatasan lahan.", [
    "Pemerintah daerah tidak menyalurkan bantuan dana darurat bencana kepada warga.",
    "Status siaga darurat dicabut kembali karena pemerintah daerah tidak memiliki lahan relokasi.",
    "Pemerintah daerah menyalurkan bantuan dana darurat bencana.",
    "Sebagian warga tetap direlokasi meskipun pemerintah daerah tidak memiliki anggaran.",
    "Tidak dapat ditarik simpulan yang pasti mengenai penyaluran bantuan dana darurat bencana.",
  ], "c"),
  buat(5, "Instansi pusat akan memberlakukan sistem kerja jarak jauh (work from anywhere) atau menambah jam lembur pegawai apabila server utama mengalami gangguan pemeliharaan. Pada hari ini, server utama mengalami gangguan pemeliharaan, tetapi instansi pusat tidak memberlakukan sistem kerja jarak jauh.", [
    "Server utama tidak mengalami gangguan pemeliharaan pada hari ini.",
    "Instansi pusat tidak menambah jam lembur pegawai.",
    "Sebagian pegawai tetap bekerja dari kantor tanpa tambahan jam lembur.",
    "Instansi pusat menambah jam lembur pegawai.",
    "Tidak dapat ditarik simpulan yang pasti mengenai penambahan jam lembur pegawai.",
  ], "d"),
];
