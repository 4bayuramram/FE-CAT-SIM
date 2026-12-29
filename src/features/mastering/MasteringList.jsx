import { useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../../components/simulasi/PackageCategoryTabs.css";
import LeaderboardRow from "../../components/leaderboard/LeaderboardRow";
import RowReveal from "../../components/leaderboard/RowReveal";
import "../../components/leaderboard/leaderboard-theme.css";

import { SUBTOPIK as DATA, slug } from "./soalGratis";
const TABS = Object.keys(DATA);

export default function MasteringList() {
  const [params, setParams] = useSearchParams();
  const tab = DATA[params.get("tab")] ? params.get("tab") : "tiu";
  const startX = useRef(0);
  const pilih = (t) => setParams({ tab: t }, { replace: true });
  const geser = (e) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    const next = TABS[TABS.indexOf(tab) + (dx < 0 ? 1 : -1)];
    if (Math.abs(dx) > 60 && next) pilih(next);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div
        className="max-w-3xl mx-auto px-4 py-6"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={geser}
      >
        <div className="rounded-2xl bg-gradient-to-br from-[#002f59] to-[#00467f] text-white p-5 md:p-6 mb-5 shadow-md">
          <h1 className="text-2xl font-bold">Mastering SKD: Naik Level, Makin Matang</h1>
          <p className="mt-2 text-sm md:text-base text-blue-100">
            Kuasai setiap submateri sesuai kisi-kisi resmi KepmenPANRB Nomor 674 Tahun 2026. Perdalam pemahaman melalui beragam variasi soal yang dikembangkan dari field report SKD tahun sebelumnya dan referensi ujian SKD Kedinasan terbaru.
            <span className="block mt-2">Setiap soal dilengkapi pembahasan mendalam dan trik cepat untuk membantu kamu menguasai setiap topik.</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            {["Soal berlevel", "Banyak variasi", "Pembahasan mendalam", "Trik cara cepat", "5 soal gratis"].map((t) => (
              <span key={t} className="rounded-full bg-white/10 border border-[#fcd401]/60 px-3 py-1">✓ {t}</span>
            ))}
          </div>
        </div>
        <div role="tablist" className="pkg-pill-tabs">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={t === tab}
              onClick={() => pilih(t)}
              className={`pkg-pill ${t === tab ? "pkg-is-active" : ""}`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {DATA[tab].map((nama, i) => (
            <RowReveal key={nama} index={i}>
              <Link to={`/mastering/${slug(nama)}`} className="block">
                <LeaderboardRow hideAvatar rank={i + 1} name={nama} location="5 soal gratis" score="Mulai" duration="›" />
              </Link>
            </RowReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
