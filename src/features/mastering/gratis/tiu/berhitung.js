const r = String.raw;
export default [
  {"no":1,"level":1,"soal":"Hasil dari $0{,}36 + \\frac{1}{4} \\times \\frac{8}{5} - \\left(\\frac{3}{5}\\right)^2$ adalah ...","pilihan":{"a":"$\\frac{3}{25}$","b":"$\\frac{6}{25}$","c":"$\\frac{7}{25}$","d":"$\\frac{9}{25}$","e":"$\\frac{10}{25}$"},"kunci":"e","pembahasan":"Oke teman-teman, langsung aja kita bongkar soal ini pakai cara cepat!\nCoba perhatikan soalnya: $0{,}36 + \\frac{1}{4} \\times \\frac{8}{5} - \\left(\\frac{3}{5}\\right)^2$. Hati-hati, jangan dijumlah dari kiri ya, karena pangkat dan perkalian wajib didahulukan.\nTriknya adalah peka melihat pola angka yang saling menghabiskan:\n\n1. Sederhanakan desimal dan pangkat dulu\n   • $0{,}36 = \\frac{36}{100} \\rightarrow$ bisa kita sederhanakan (bagi $4$) jadi $\\frac{9}{25}$.\n   • Bagian belakang: $\\left(\\frac{3}{5}\\right)^2 = \\frac{9}{25}$.\n   • Wah, di depan $+\\frac{9}{25}$, di belakang $-\\frac{9}{25}$. Langsung coret aja karena hasilnya $0$! Enggak perlu hitung manual.\n2. Hitung bagian perkalian yang tersisa\n   • Tinggal $\\frac{1}{4} \\times \\frac{8}{5}$. Angka $8$ dan $4$ bisa dicoret (bagi $4$), jadinya $\\frac{2}{5}$.\n3. Samakan penyebut ke $25$ (sesuai opsi jawaban)\n   • $\\frac{2}{5}$ dikali $\\frac{5}{5}$ menjadi $\\frac{10}{25}$. Enak banget, langsung kelihatan!\n\n Jawaban: E. $\\frac{10}{25}$\nJadi, kuncinya selalu ubah desimal ke pecahan paling sederhana di awal supaya pola yang bisa dicoret langsung terlihat.\n$0{,}36+\\frac{1}{4}\\times \\frac{8}{5}-\\left(\\frac{3}{5}\\right)^{2}$\n$=\\frac{36}{100}+\\left(\\frac{1}{4}\\times \\frac{8}{5}\\right)-\\frac{3^{2}}{5^{2}}$\n$=\\frac{36\\div 4}{100\\div 4}+\\left(\\frac{1}{1}\\times \\frac{2}{5}\\right)-\\frac{9}{25}$\n$=\\frac{9}{25}+\\frac{2}{5}-\\frac{9}{25}$\n$=\\left(\\frac{9}{25}-\\frac{9}{25}\\right)+\\left(\\frac{2\\times 5}{5\\times 5}\\right)$\n$=0+\\frac{10}{25}$\n$=\\frac{10}{25}$","cara_cepat":""},
  {
    no: 2,
    level: 1,
    soal: r`Hasil dari $\left(\left(1\frac{1}{3} + \frac{2}{5}\right) \div 2\frac{3}{5}\right)^{-2} = \dots$`,
    pilihan: {
      a: r`$\frac{4}{9}$`,
      b: r`$1\frac{1}{2}$`,
      c: r`$1\frac{7}{9}$`,
      d: r`$2\frac{1}{4}$`,
      e: r`$2\frac{7}{9}$`
    },
    kunci: "d",
    pembahasan: r`Coba perhatikan soalnya: $\left(\left(1\frac{1}{3} + \frac{2}{5}\right) \div 2\frac{3}{5}\right)^{-2}$. Hati-hati, jangan langsung dihitung pangkatnya, karena operasi di dalam kurung terdalam wajib dibereskan dulu.

Triknya adalah ubah semua ke pecahan biasa dan manfaatkan sifat pangkat negatif:

1. Bereskan penjumlahan di kurung paling dalam
   • Ubah $1\frac{1}{3}$ jadi $\frac{4}{3}$, lalu samakan penyebut dengan $\frac{2}{5}$ ke per-$15$. Jadinya $\frac{20}{15} + \frac{6}{15} = \frac{26}{15}$.

2. Ubah pembagian menjadi perkalian balik
   • Pecahan campuran $2\frac{3}{5}$ sama dengan $\frac{13}{5}$. Karena tandanya bagi ($\div $), kita balik jadi $\times \frac{5}{13}$.
   • Wah, enak banget! Angka $26$ dan $13$ bisa dicoret (sisa $2$), lalu $5$ dan $15$ juga bisa dicoret (sisa $3$). Hasil dalam kurung langsung menyusut jadi $\frac{2}{3}$!

3. Eksekusi pangkat negatif dengan membalik pecahan
   • Mindset-nya adalah pangkat minus artinya posisi pembilang dan penyebut dibalik. Jadi $\left(\frac{2}{3}\right)^{-2}$ berubah jadi $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$, atau $2\frac{1}{4}$. Gampang banget!

Jawaban: D. $2\frac{1}{4}$

Jadi, kuncinya selalu ubah pecahan campuran ke pecahan biasa agar angka yang bisa dicoret silang langsung terlihat, lalu balik pecahannya saat bertemu pangkat negatif.

$\left(\left(1\frac{1}{3}+\frac{2}{5}\right)\div 2\frac{3}{5}\right)^{-2}$

$=\left(\left(\frac{(1\times 3)+1}{3}+\frac{2}{5}\right)\div \frac{(2\times 5)+3}{5}\right)^{-2}$

$=\left(\left(\frac{4}{3}+\frac{2}{5}\right)\div \frac{13}{5}\right)^{-2}$

$=\left(\left(\frac{4\times 5}{3\times 5}+\frac{2\times 3}{5\times 3}\right)\div \frac{13}{5}\right)^{-2}$

$=\left(\left(\frac{20}{15}+\frac{6}{15}\right)\div \frac{13}{5}\right)^{-2}$

$=\left(\frac{26}{15}\div \frac{13}{5}\right)^{-2}$

$=\left(\frac{26}{15}\times \frac{5}{13}\right)^{-2}$

$=\left(\frac{\cancel{26}^{2}}{\cancel{15}^{3}}\times \frac{\cancel{5}^{1}}{\cancel{13}^{1}}\right)^{-2}$

$=\left(\frac{2\times 1}{3\times 1}\right)^{-2}$

$=\left(\frac{2}{3}\right)^{-2}$

$=\left(\frac{3}{2}\right)^{2}$

$=\frac{3^{2}}{2^{2}}$

$=\frac{9}{4}$

$=2\frac{1}{4}$`,
    cara_cepat: "",
  },
  {
    no: 3,
    level: 1,
    soal: r`Hasil dari $3\sqrt{1{,}8} - 2\sqrt{20} + \sqrt{3{,}2}$ adalah ....`,
    pilihan: { a: r`$-11\sqrt{\frac{1}{5}}$`, b: r`$-7\sqrt{\frac{1}{5}}$`, c: r`$-3\sqrt{\frac{1}{5}}$`, d: r`$5\sqrt{\frac{1}{5}}$`, e: r`$7\sqrt{\frac{1}{5}}$` },
    kunci: "b",
    pembahasan: r`Ketemu akar di dalam desimal, terus pas ngelirik pilihan ganda eh bentuknya malah pecahan semua kalian pasti langsung mikir, "Ini gimana nyambungnya, ya kan?"

Kalau dikerjakan manual satu-satu dari depan, bisa lama banget dan rawan kejebak koma. Logikanya simpel: daripada kita nebak-nebak arahnya mau ke mana, mending kita contek "cetakan akhir" yang diminta oleh opsi jawaban!

• Lihat cetakannya dulu: Semua opsi kompak pakai $\sqrt{\frac{1}{5}}$. Artinya apa? Setiap suku di soal ($1{,}8$, $20$, dan $3{,}2$) wajib kita paksa memunculkan $\frac{1}{5}$ di dalam akarnya.
• Bongkar yang desimal: $1{,}8$ itu $\frac{18}{10}$, bisa dicoret bagi $2$ jadi $\frac{9}{5}$ alias $9 \times \frac{1}{5}$. Nah, $\sqrt{9}$ keluar jadi $3$, ketemu $3$ di depan jadinya $9\sqrt{\frac{1}{5}}$. Lakukan hal sama buat $3{,}2$: jadi $\frac{32}{10} \rightarrow \frac{16}{5}$, sehingga $\sqrt{16}$ keluar mulus jadi $4\sqrt{\frac{1}{5}}$.
• Sikat yang tengah: Gimana caranya angka $20$ punya unsur $\frac{1}{5}$? Ya tinggal tulis $\frac{100}{5}$! Ini menarik, karena $100$ itu bilangan kuadrat sempurna—akarnya langsung keluar $10$, dikali $-2$ jadinya $-20\sqrt{\frac{1}{5}}$.

Sekarang akarnya sudah kembar semua, tinggal hitung angka depannya: $9 - 20 + 4 = -7$. Selesai di bawah semenit!

Jawaban: B. $-7\sqrt{\frac{1}{5}}$

Jadi, kuncinya jangan panik melihat bentuk akar yang berbeda-beda, tapi langsung jadikan bentuk akar pada opsi jawaban sebagai patokan untuk memecah bilangan di dalam akar.

$3\sqrt{1{,}8}-2\sqrt{20}+\sqrt{3{,}2}$

$=3\sqrt{\frac{18}{10}}-2\sqrt{20}+\sqrt{\frac{32}{10}}$

$=3\sqrt{\frac{\cancel{18}^{9}}{\cancel{10}^{5}}}-2\sqrt{20\times \frac{5}{5}}+\sqrt{\frac{\cancel{32}^{16}}{\cancel{10}^{5}}}$

$=3\sqrt{\frac{9}{5}}-2\sqrt{\frac{100}{5}}+\sqrt{\frac{16}{5}}$

$=3\sqrt{9\times \frac{1}{5}}-2\sqrt{100\times \frac{1}{5}}+\sqrt{16\times \frac{1}{5}}$

$=3\cdot \sqrt{9}\cdot \sqrt{\frac{1}{5}}-2\cdot \sqrt{100}\cdot \sqrt{\frac{1}{5}}+\sqrt{16}\cdot \sqrt{\frac{1}{5}}$

$=(3\times 3)\sqrt{\frac{1}{5}}-(2\times 10)\sqrt{\frac{1}{5}}+4\sqrt{\frac{1}{5}}$

$=9\sqrt{\frac{1}{5}}-20\sqrt{\frac{1}{5}}+4\sqrt{\frac{1}{5}}$

$=(9-20+4)\sqrt{\frac{1}{5}}$

$=-7\sqrt{\frac{1}{5}}$`,
    cara_cepat: "",
  },
  {"no":4,"level":1,"soal":"Hasil dari $\\left(4^{-2} + 3^{-2}\\right) \\div \\frac{25}{18} \\times 20\\% = \\dots$","pilihan":{"a":"$0{,}25\\%$","b":"$2{,}5\\%$","c":"$12{,}5\\%$","d":"$20\\%$","e":"$25\\%$"},"kunci":"b","pembahasan":"Ketemu soal kombinasi pangkat minus, pembagian pecahan, terus diujungnya ada persen, kalian jangan buru-buru ngubah persennya ke $\\frac{20}{100}$ di awal, ya!\nKenapa? Karena opsi jawabannya semuanya minta hasil dalam bentuk persen. Mindset-nya adalah biarkan simbol % itu tetap utuh sampai baris terakhir, sementara kita fokus \"membantai\" bagian depannya pakai sistem coret!\n\n• **Ubah pangkat minus jadi pecahan biasa:** Ingat, pangkat minus cuma nyuruh kita nurunin posisinya ke bawah. Jadi $4^{-2} + 3^{-2}$ langsung berubah jadi $\\frac{1}{16} + \\frac{1}{9}$. Samakan penyebutnya ke $144$, atasnya tinggal $9 + 16 = 25$. Dapatlah $\\frac{25}{144}$.\n• **Manfaatkan jebakan pembagian:** Begitu ketemu $\\div \\frac{25}{18}$, langsung balik jadi $\\times \\frac{18}{25}$. Wah, ini menarik! Pembilang $25$ sama penyebut $25$ langsung habis dicoret! Terus $18$ sama $144$ juga bisa dicoret (sama-sama dibagi $18$), sisanya tinggal $\\frac{1}{8}$.\n• **Kalikan langsung ke persennya:**\nSekarang tinggal $\\frac{1}{8} \\times 20\\%$. Sama saja dengan $20\\%$ dibagi $8$, hasilnya pas banget $2{,}5\\%$. Hati-hati jangan ketukar sama opsi A ($0{,}25\\%$) atau E ($25\\%$) ya!\n\n**Jawaban: B. $2{,}5\\%$**\nJadi, kuncinya pertahankan simbol persen hingga akhir jika semua opsi berbentuk persen, dan ubah pangkat negatif menjadi pecahan biasa agar pembilang yang kembar bisa langsung dicoret saat pembagian dibalik.\n$\\left(4^{-2}+3^{-2}\\right)\\div \\frac{25}{18}\\times 20\\%$\n$=\\left(\\frac{1}{4^{2}}+\\frac{1}{3^{2}}\\right)\\div \\frac{25}{18}\\times 20\\%$\n$=\\left(\\frac{1}{16}+\\frac{1}{9}\\right)\\div \\frac{25}{18}\\times 20\\%$\n$=\\left(\\frac{1\\times 9}{16\\times 9}+\\frac{1\\times 16}{9\\times 16}\\right)\\div \\frac{25}{18}\\times 20\\%$\n$=\\left(\\frac{9+16}{144}\\right)\\div \\frac{25}{18}\\times 20\\%$\n$=\\frac{25}{144}\\times \\frac{18}{25}\\times 20\\%$\n$=\\frac{\\cancel{25}^{1}}{\\cancel{144}^{8}}\\times \\frac{\\cancel{18}^{1}}{\\cancel{25}^{1}}\\times 20\\%$\n$=\\frac{1}{8}\\times 20\\%$\n$=\\frac{20\\%}{8}$\n$=\\frac{\\cancel{20}^{5}}{\\cancel{8}^{2}}\\%$\n$=\\frac{5}{2}\\%$\n$=2{,}5\\%$","cara_cepat":""},
  {
    no: 5,
    level: 1,
    soal: r`Hasil dari $\frac{12}{\sqrt{7} - \sqrt{3}} + (16)^{\frac{3}{4}} - 3\sqrt{7}$ adalah ....`,
    pilihan: { a: r`$6 + 3\sqrt{3}$`, b: r`$8 - 3\sqrt{3}$`, c: r`$8 + 3\sqrt{3}$`, d: r`$8 + 3\sqrt{7}$`, e: r`$12 + 3\sqrt{3}$` },
    kunci: "c",
    pembahasan: r`Begitu ngeliat ada akar nyempil di bagian bawah pecahan ($\sqrt{7} - \sqrt{3}$), **reaksi pertama kalian jangan langsung panik dulu!** Soal model begini justru sengaja didesain supaya saling menghabiskan di akhir, asal kita tahu celah masuknya.

**Logikanya** kita pecah soal ini jadi dua area kerja terpisah sebelum digabung sama ekornya:

• **Rasionalkan pecahan depan pakai trik selisih kuadrat:** Kalau bawahnya $\sqrt{7} - \sqrt{3}$, cukup kalikan sekawannya ($\sqrt{7} + \sqrt{3}$). Bagian bawah otomatis berubah jadi selisih angkanya saja: $7 - 3 = 4$. **Enak banget!** Angka $12$ di atas langsung **bisa dicoret** sama $4$, hasilnya $3(\sqrt{7} + \sqrt{3})$ atau $3\sqrt{7} + 3\sqrt{3}$.
• **Jinakkan pangkat pecahannya:** Ketemu $(16)^{\frac{3}{4}}$, jangan hitung $16$ pangkat $3$ dulu—bisa gede banget dan lama! **Ubah** $16$ jadi $2^{4}$ supaya pangkat $4$-nya langsung **bisa dicoret** sama penyebut $\frac{3}{4}$. Sisanya tinggal $2^3 = 8$.
• **Gabung dan coret kembarannya:** Sekarang susun ulang semua hasilnya: $3\sqrt{7} + 3\sqrt{3} + 8 - 3\sqrt{7}$. Kelihatan kan? Suku $+3\sqrt{7}$ dan $-3\sqrt{7}$ langsung habis jadi nol, menyisakan $8 + 3\sqrt{3}$.

**Jawaban: C. $8 + 3\sqrt{3}$**

**Jadi, kuncinya** selesaikan rasionalisasi akar sekawan dan penyederhanaan basis pangkat secara terpisah terlebih dahulu agar suku akar yang kembar langsung terlihat saling meniadakan.

$\frac{12}{\sqrt{7}-\sqrt{3}}+(16)^{\frac{3}{4}}-3\sqrt{7}$

$=\left(\frac{12}{\sqrt{7}-\sqrt{3}}\times \frac{\sqrt{7}+\sqrt{3}}{\sqrt{7}+\sqrt{3}}\right)+\left(2^{4}\right)^{\frac{3}{4}}-3\sqrt{7}$

$=\frac{12(\sqrt{7}+\sqrt{3})}{(\sqrt{7})^{2}-(\sqrt{3})^{2}}+2^{\cancel{4}^{1}\times \frac{3}{\cancel{4}^{1}}}-3\sqrt{7}$

$=\frac{12(\sqrt{7}+\sqrt{3})}{7-3}+2^{3}-3\sqrt{7}$

$=\frac{\cancel{12}^{3}(\sqrt{7}+\sqrt{3})}{\cancel{4}^{1}}+8-3\sqrt{7}$

$=3(\sqrt{7}+\sqrt{3})+8-3\sqrt{7}$

$=3\sqrt{7}+3\sqrt{3}+8-3\sqrt{7}$

$=\left(\cancel{3\sqrt{7}}-\cancel{3\sqrt{7}}\right)+8+3\sqrt{3}$

$=0+8+3\sqrt{3}$

$=8+3\sqrt{3}$`,
    cara_cepat: "",
  },
];
