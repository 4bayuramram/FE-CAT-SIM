export default [1, 2, 3, 4, 5].map((no) => ({
  no,
  level: 1,
  soal: `Soal Silogisme ${no} (ganti dengan soal asli)`,
  pilihan: { a: "A", b: "B", c: "C", d: "D", e: "E" },
  kunci: "b",
  pembahasan: "Pembahasan.",
  cara_cepat: "",
}));
