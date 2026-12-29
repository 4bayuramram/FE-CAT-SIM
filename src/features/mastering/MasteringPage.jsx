import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { cariSubtopik } from "./soalGratis";
import useSoal from "./useSoal";
import SoalCard from "./SoalCard";
import NavNomor from "./NavNomor";
import Pembahasan from "./Pembahasan";
import "./mastering.css";
import Paywall from "./Paywall";

const gelap = () => window.matchMedia("(prefers-color-scheme: dark)");

export default function MasteringPage() {
  const info = cariSubtopik(useParams().subtopik);
  return info ? <Latihan key={info.nama} {...info} /> : <Navigate to="/mastering" replace />;
}

function Latihan({ kategori, nama: TOPIK }) {
  const { punya, soal: SOAL } = useSoal(kategori, TOPIK);
  const [sistem, setSistem] = useState(() => (gelap().matches ? "dark" : "light"));
  const [manual, setManual] = useState(() => localStorage.getItem("mst-tema-manual"));
  const tema = manual || sistem;
  const [aktif, setAktif] = useState(0);
  const [jawaban, setJawaban] = useState({});
  const [bahas, setBahas] = useState(false);
  const [nav, setNav] = useState(false);
  const [tawar, setTawar] = useState(false);
  const item = SOAL[aktif];
  const jawab = jawaban[item.no];
  const benar = SOAL.filter((s) => jawaban[s.no] === s.kunci).length;

  useEffect(() => {
    const media = gelap();
    const ikuti = (e) => setSistem(e.matches ? "dark" : "light");
    media.addEventListener("change", ikuti);
    return () => media.removeEventListener("change", ikuti);
  }, []);

  // Pilihan sama dengan tema perangkat = kembali ke mode otomatis
  const gantiTema = () => {
    const baru = tema === "light" ? "dark" : "light";
    if (baru === sistem) {
      localStorage.removeItem("mst-tema-manual");
      setManual(null);
    } else {
      localStorage.setItem("mst-tema-manual", baru);
      setManual(baru);
    }
  };
  const go = (i) => {
    setAktif(i);
    setNav(false);
    setBahas(false);
  };
  const ulang = () => {
    setJawaban({});
    go(0);
  };

  return (
    <>
    <div className="mst" data-theme={tema}>
      <header>
        <Link to={"/mastering?tab=" + kategori} aria-label="Kembali">←</Link>
        <span className="mst-besar">{Object.keys(jawaban).length}/{SOAL.length}</span>
        <span>Benar {benar}</span>
        <button onClick={ulang}>Ulang</button>
        <button className="mst-tema" onClick={gantiTema} aria-label={tema === "light" ? "Mode gelap" : "Mode terang"}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {tema === "light" ? (
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </>
            )}
          </svg>
        </button>
      </header>

      <main>
        <section className="mst-card mst-panel">
          <div className="mst-isi">
            <h2>Soal {item.no} · {TOPIK}</h2>
            <SoalCard item={item} jawab={jawab} />
            {jawab && (
              <div className="mst-bahas">
                <button className="mst-toggle" aria-expanded={bahas} onClick={() => setBahas(!bahas)}>
                  {bahas ? "Tutup Pembahasan" : "Lihat Pembahasan"}
                </button>
                {bahas && <Pembahasan item={item} jawab={jawab} />}
              </div>
            )}
          </div>
          <div className="mst-bawah">
            <div className="mst-jawab">
              {Object.keys(item.pilihan).map((k) => (
                <button
                  key={k}
                  className={jawab === k ? (k === item.kunci ? "benar" : "salah") : ""}
                  disabled={!!jawab}
                  onClick={() => setJawaban({ ...jawaban, [item.no]: k })}
                >
                  {k.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="mst-aksi">
              <button className="prev" disabled={aktif === 0} onClick={() => go(aktif - 1)}>Sebelumnya</button>
              <button className="pri" disabled={punya && aktif === SOAL.length - 1} onClick={() => (aktif === SOAL.length - 1 ? setTawar(true) : go(aktif + 1))}>Selanjutnya</button>
            </div>
          </div>
        </section>

        {nav && <div className="mst-latar" onClick={() => setNav(false)} />}
        <aside className={"mst-card mst-nav" + (nav ? " tampil" : "")}>
          <NavNomor judul={TOPIK} soal={SOAL} aktif={aktif} jawaban={jawaban} onGo={go} onKunci={() => setTawar(true)} punya={punya} />
        </aside>
      </main>

      <footer>
        <button className={nav ? "" : "on"} onClick={() => setNav(false)}>Soal</button>
        <button className={nav ? "on" : ""} onClick={() => setNav(true)}>Navigasi</button>
      </footer>
    </div>
    {tawar && <Paywall kategori={kategori} onClose={() => setTawar(false)} />}
    </>
  );
}
