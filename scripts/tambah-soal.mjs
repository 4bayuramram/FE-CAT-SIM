// Pakai: node scripts/tambah-soal.mjs soal-input/soal.txt
// Nomor 1-5 masuk file .js, nomor 6+ menjadi file .sql untuk SQL Editor
import fs from "fs";

const gagal = (p) => { console.log("DIBATALKAN:", p); process.exit(1); };
const rapikan = (t) => t
  .replace(/\\\(([\s\S]*?)\\\)/g, (m, x) => "$" + x.replace(/(\d),(\d)/g, "$1{,}$2") + "$")
  .replace(/^---\s*$/gm, "").replace(/^\s*\* /gm, "• ").trim();

function baca(blok) {
  const data = {}, pilihan = {};
  let bagian = null;
  for (const baris of blok.split(/\r?\n/)) {
    const kepala = baris.match(/^(KATEGORI|SUBTOPIK|NOMOR|KUNCI|SOAL|TABEL|PERTANYAAN|PEMBAHASAN):\s*(.*)$/);
    const opsi = baris.match(/^\s*(?:\* )?([A-E])\.\s+(.*)$/);
    if (kepala && (bagian !== "PEMBAHASAN")) { bagian = kepala[1]; data[bagian] = kepala[2]; }
    else if (opsi && bagian !== "PEMBAHASAN") { bagian = opsi[1]; pilihan[opsi[1].toLowerCase()] = opsi[2]; }
    else if (/^[A-E]$/.test(bagian || "")) { if (baris.trim()) pilihan[bagian.toLowerCase()] += "\n" + baris; }
    else if (bagian) data[bagian] += "\n" + baris;
  }
  const ambil = (k) => rapikan(data[k] || "");
  const soal = {
    kategori: ambil("KATEGORI").toLowerCase(),
    subtopik: ambil("SUBTOPIK").toLowerCase().replaceAll(" ", "-"),
    no: Number(ambil("NOMOR")), kunci: ambil("KUNCI").toLowerCase(),
    soal: ambil("SOAL"), pertanyaan: ambil("PERTANYAAN"), pembahasan: ambil("PEMBAHASAN"),
    pilihan: Object.fromEntries(Object.entries(pilihan).map(([k, v]) => [k, rapikan(v)])),
  };
  const [headers, ...rows] = ambil("TABEL").split("\n").filter(Boolean).map((r) => r.split("|").map((c) => c.trim()));
  if (headers) soal.tabel = { headers, rows };

  const sumber = fs.readFileSync("src/features/mastering/soalGratis.js", "utf8");
  const daftar = sumber.match(new RegExp(soal.kategori + ": \\[([^\\]]*)\\]"))?.[1] || "";
  const ids = [...daftar.matchAll(/"([^"]+)"/g)].map((m) => m[1].toLowerCase().replaceAll(" ", "-"));
  const label = soal.subtopik + " no " + soal.no + ": ";
  if (soal.kategori === "tkp") gagal("TKP belum didukung");
  if (!ids.includes(soal.subtopik)) gagal(label + "kategori/subtopik tidak dikenal. Pilihan: " + ids.join(", "));
  if (!Number.isInteger(soal.no) || soal.no < 1) gagal(label + "NOMOR salah");
  if (Object.keys(soal.pilihan).join("") !== "abcde") gagal(label + "pilihan harus A sampai E");
  if (!soal.pilihan[soal.kunci]) gagal(label + "KUNCI harus A-E");
  if (!soal.soal || !soal.pembahasan) gagal(label + "SOAL atau PEMBAHASAN kosong");
  return soal;
}

const input = process.argv[2] || "soal-input/soal.txt";
const semua = fs.readFileSync(input, "utf8").split(/^={3,}\s*$/m).filter((b) => b.trim()).map(baca);

const q = (t) => "$mst$" + t + "$mst$";
const sql = [];
for (const { kategori, subtopik, ...s } of semua) {
  if (s.no <= 5) {
    if (s.tabel === undefined) delete s.tabel;
    const f = `src/features/mastering/gratis/${kategori}/${subtopik}.js`;
    const lama = fs.existsSync(f)
      ? (await import("data:text/javascript," + encodeURIComponent(fs.readFileSync(f, "utf8")))).default
      : [];
    const baru = [...lama.filter((x) => x.no !== s.no), { level: 1, ...s }].sort((a, b) => a.no - b.no);
    fs.mkdirSync(f.slice(0, f.lastIndexOf("/")), { recursive: true });
    fs.writeFileSync(f, "export default " + JSON.stringify(baru, null, 2) + ";\n");
    console.log("OK gratis:", f, "| nomor di file:", baru.map((x) => x.no).join(","));
  } else {
    if (s.tabel || s.pertanyaan) gagal("TABEL/PERTANYAAN untuk nomor 6+ belum didukung");
    const opsi = Object.entries(s.pilihan).map(([k, v]) => `'${k}', ${q(v)}`).join(", ");
    sql.push(`insert into public.mastering_questions (kategori, subtopik, nomor, level, soal, pilihan, kunci, pembahasan, cara_cepat)
values ('${kategori}', '${subtopik}', ${s.no}, 1, ${q(s.soal)}, jsonb_build_object(${opsi}), '${s.kunci}', ${q(s.pembahasan)}, '')
on conflict (subtopik, nomor) do update set soal = excluded.soal, pilihan = excluded.pilihan,
  kunci = excluded.kunci, pembahasan = excluded.pembahasan;`);
  }
}
if (sql.length) {
  fs.writeFileSync("soal-input/hasil.sql", sql.join("\n\n") + "\n");
  console.log("OK", sql.length, "soal berbayar -> soal-input/hasil.sql (paste ke SQL Editor)");
}
