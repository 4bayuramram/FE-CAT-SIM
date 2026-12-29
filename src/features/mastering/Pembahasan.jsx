export default function Pembahasan({ item, jawab }) {
  return (
    <div className="mst-isi-bahas">
      <p>
        Jawaban kamu: <b>{jawab.toUpperCase()}</b> · Jawaban benar: <b>{item.kunci.toUpperCase()}</b>
      </p>
      <p>{item.pembahasan}</p>
    </div>
  );
}
