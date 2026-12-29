import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import OpenInFullRoundedIcon from "@mui/icons-material/OpenInFullRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import MathText from "../../components/common/MathText";

function Isi({ item, jawab }) {
  return (
    <>
      <p style={{ marginBottom: 12 }}>
        Jawaban kamu: <b>{jawab.toUpperCase()}</b> · Jawaban benar: <b>{item.kunci.toUpperCase()}</b>
      </p>
      <div style={{ lineHeight: 2, overflowX: "auto" }}>
        {item.pembahasan.split("\n").map((baris, i) =>
          baris.trim() ? (
            <p key={i} style={{ margin: "0 0 10px", paddingLeft: baris.trim().startsWith("•") ? 18 : 0 }}>
              {baris.trim().split(/\*\*(.+?)\*\*/).map((tebal, j) =>
                j % 2 ? <b key={j}><MathText text={tebal} /></b> : <MathText key={j} text={tebal} />
              )}
            </p>
          ) : (
            <div key={i} style={{ height: 12 }} />
          )
        )}
      </div>
    </>
  );
}

export default function Pembahasan({ item, jawab }) {
  const [penuh, setPenuh] = useState(false);

  useEffect(() => {
    if (!penuh) return;
    const lama = document.body.style.overflow;
    const tutup = (e) => e.key === "Escape" && setPenuh(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", tutup);
    return () => {
      document.body.style.overflow = lama;
      window.removeEventListener("keydown", tutup);
    };
  }, [penuh]);

  return (
    <>
      <button type="button" onClick={() => setPenuh(true)} aria-label="Perbesar pembahasan" title="Perbesar" style={{ position: "absolute", top: 20, right: 0, width: 28, height: 28, padding: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.7, background: "transparent", border: "none", color: "inherit", cursor: "pointer" }}>
        <OpenInFullRoundedIcon sx={{ fontSize: 16 }} />
      </button>
      <div className="mst-isi-bahas">
      <Isi item={item} jawab={jawab} />

      {penuh &&
        createPortal(
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm p-3 md:p-8" onClick={() => setPenuh(false)}>
          <div role="dialog" aria-modal="true" aria-label="Pembahasan" onClick={(e) => e.stopPropagation()} className="flex flex-col w-full max-w-3xl max-h-[85dvh] overflow-hidden rounded-2xl bg-white text-gray-900 shadow-2xl">
            <div className="flex items-center justify-between bg-[#00467f] text-white" style={{ padding: "14px 24px" }}>
              <h2 className="font-bold">Pembahasan Soal {item.no}</h2>
              <button type="button" onClick={() => setPenuh(false)} aria-label="Tutup" className="p-1">
                <CloseRoundedIcon />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain" style={{ padding: "24px clamp(20px, 6vw, 40px) 32px" }}>
              <div className="max-w-3xl mx-auto text-base md:text-lg">
                <Isi item={item} jawab={jawab} />
              </div>
            </div>
          </div>
          </div>,
          document.body
        )}
      </div>
    </>
  );
}
