export const SUBTOPIK = {
  tiu: ["Silogisme", "Penalaran Induktif", "Analitis", "Berhitung", "Deret Angka", "Perbandingan Kuantitatif", "Soal Cerita", "Serial Figural", "Analogi Figural", "Penalaran Matriks"],
  twk: ["Nasionalisme", "Integritas", "Bela Negara", "Empat Konsensus Kebangsaan", "Bahasa Indonesia"],
  tkp: ["Pelayanan Publik", "Jejaring Kerja", "Sosial Budaya", "TIK", "Profesionalisme", "Anti Radikalisme"],
};
export const slug = (s) => s.toLowerCase().replaceAll(" ", "-");

export const cariSubtopik = (id) => {
  for (const [kategori, daftar] of Object.entries(SUBTOPIK)) {
    const nama = daftar.find((n) => slug(n) === id);
    if (nama) return { kategori, nama };
  }
  return null;
};

// Soal contoh gratis (1-5). Soal 6+ hanya boleh dari DB.
const FILE = import.meta.glob("./gratis/*/*.js", { eager: true, import: "default" });

export const soalGratis = (nama) =>
  FILE["./gratis/" + cariSubtopik(slug(nama)).kategori + "/" + slug(nama) + ".js"]?.map((s) => ({
    ...s,
    pembahasan: [s.pembahasan, s.cara_cepat && "Cara cepat: " + s.cara_cepat].filter(Boolean).join("\n\n"),
  })) ??
  [1, 2, 3, 4, 5].map((no) => ({
    no,
    soal: `Contoh soal ${nama} nomor ${no}. Pilih jawaban yang paling tepat.`,
    pilihan: { a: "Pilihan A", b: "Pilihan B (benar)", c: "Pilihan C", d: "Pilihan D", e: "Pilihan E" },
    kunci: "b",
    pembahasan: `Pembahasan contoh ${nama} nomor ${no}.`,
  }));
