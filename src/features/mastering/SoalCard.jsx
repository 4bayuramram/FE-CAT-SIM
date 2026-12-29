import MathText from "../../components/common/MathText";
export default function SoalCard({ item, jawab }) {
  return (
    <>
      <p className="mst-soal"><MathText text={item.soal} /></p>
      {Object.entries(item.pilihan).map(([k, teks]) => {
        let cls = "mst-teks";
        if (jawab && k === item.kunci) cls += " benar";
        else if (jawab === k) cls += " salah";
        return <p key={k} className={cls}><b>{k.toUpperCase()}.</b> <MathText text={teks} /></p>;
      })}
    </>
  );
}
