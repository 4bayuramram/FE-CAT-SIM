import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { slug, soalGratis } from "./soalGratis";

// Soal 1-5 dari frontend, 6+ dari DB (RLS hanya memberi data ke pembeli)
export default function useSoal(kategori, nama) {
  const [db, setDb] = useState({ punya: false, soal: [] });

  useEffect(() => {
    let batal = false;
    (async () => {
      const akses = await supabase.from("mastering_access").select("kategori").eq("kategori", kategori).limit(1);
      if (!akses.data?.length) return;
      const { data, error } = await supabase
        .from("mastering_questions")
        .select("nomor, soal, pilihan, kunci, pembahasan, cara_cepat")
        .eq("subtopik", slug(nama))
        .order("nomor");
      if (error) return console.error(error);
      const soal = data.map((s) => ({
        ...s,
        no: s.nomor,
        pembahasan: [s.pembahasan, s.cara_cepat && "Cara cepat: " + s.cara_cepat].filter(Boolean).join("\n\n"),
      }));
      if (!batal) setDb({ punya: true, soal });
    })();
    return () => { batal = true; };
  }, [kategori, nama]);

  return { punya: db.punya, soal: [...soalGratis(nama), ...db.soal] };
}
