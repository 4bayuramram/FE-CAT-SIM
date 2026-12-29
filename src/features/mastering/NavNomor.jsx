import LockRoundedIcon from "@mui/icons-material/LockRounded";
export default function NavNomor({ judul, soal, aktif, jawaban, onGo, onKunci, punya }) {
  return (
    <>
      <h3>{judul} ({punya ? "soal" : "gratis"} 1–{soal.length})</h3>
      <div className="mst-grid">
        {soal.map((s, i) => {
          const j = jawaban[s.no];
          let cls = j ? (j === s.kunci ? "benar" : "salah") : "";
          if (i === aktif) cls += " aktif";
          return (
            <button key={s.no} className={cls} onClick={() => onGo(i)}>{s.no}</button>
          );
        })}
        {!punya && [6, 7, 8, 9, 10].map((no) => (
          <button key={no} onClick={onKunci} style={{ opacity: 0.5 }} aria-label={"Soal " + no + " terkunci"}><LockRoundedIcon sx={{ fontSize: 14, mr: "2px", verticalAlign: "-2px" }} />{no}</button>
        ))}
      </div>
    </>
  );
}
