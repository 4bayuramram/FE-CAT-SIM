// Harga sementara, nanti dibaca dari database
const HARGA = { tiu: 32000, twk: 20000, tkp: 18000, skd: 55000 };
const rp = (n) => "Rp" + n.toLocaleString("id-ID");

export default function Paywall({ kategori, onClose }) {
  const paket = [
    [kategori, `Mastering ${kategori.toUpperCase()}`, `Semua subtopik ${kategori.toUpperCase()}`],
    ["skd", "Full Mastering SKD", "Semua subtopik TIU, TWK, dan TKP"],
  ];
  return (
    <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" className="w-full max-w-sm rounded-2xl bg-white text-gray-900 p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-bold text-[#00467f]">Buka soal berikutnya</h2>
        <p className="text-sm text-gray-600 mt-1">Sekali beli, akses selamanya, termasuk tambahan soal.</p>
        {paket.map(([id, nama, ket]) => (
          <div key={id} className="mt-3 rounded-xl border border-[#00467f] p-3">
            <div className="flex justify-between gap-2 font-bold">
              <span>{nama}</span>
              <span>{rp(HARGA[id])}</span>
            </div>
            <p className="text-xs text-gray-500">{ket}</p>
            <button disabled className="mt-2 w-full rounded-lg bg-[#00467f] text-white py-2 text-sm font-semibold opacity-50">
              Pembayaran segera hadir
            </button>
          </div>
        ))}
        <button onClick={onClose} className="mt-3 w-full text-sm text-gray-500">Nanti saja</button>
      </div>
    </div>
  );
}
