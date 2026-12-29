export default [
  {
    "no": 1,
    "soal": "Contoh soal Perbandingan Kuantitatif 1",
    "pilihan": {
      "a": "A",
      "b": "B",
      "c": "C",
      "d": "D",
      "e": "E"
    },
    "kunci": "a",
    "pembahasan": "Pembahasan menyusul."
  },
  {
    "no": 2,
    "soal": "Contoh soal Perbandingan Kuantitatif 2",
    "pilihan": {
      "a": "A",
      "b": "B",
      "c": "C",
      "d": "D",
      "e": "E"
    },
    "kunci": "a",
    "pembahasan": "Pembahasan menyusul."
  },
  {
    "no": 3,
    "soal": "Contoh soal Perbandingan Kuantitatif 3",
    "pilihan": {
      "a": "A",
      "b": "B",
      "c": "C",
      "d": "D",
      "e": "E"
    },
    "kunci": "a",
    "pembahasan": "Pembahasan menyusul."
  },
  {
    "no": 4,
    "level": 1,
    "soal": "Diketahui $y$ adalah bilangan bulat. Berapakah nilai $y$?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n$\\boldsymbol{(1)\\;\\; y^{2}-4y+4=0}$\n$\\boldsymbol{(2)\\;\\; |y-2|=0}$",
    "pilihan": {
      "a": "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.",
      "b": "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.",
      "c": "Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.",
      "d": "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.",
      "e": "Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."
    },
    "kunci": "d",
    "pembahasan": "Oke, coba kita lihat soal nomor 4 ini. Secara konsep Perbandingan Kuantitatif (PBK), kita cukup menguji apakah masing-masing data mengunci variabel $y$ menjadi satu nilai tunggal tanpa ambiguitas.\nCaranya, cek kecukupan tiap pernyataan:\n\n1. Cek (1) saja: $y^2 - 4y + 4 = 0$ adalah kuadrat sempurna $(y - 2)^2 = 0$, sehingga akarnya kembar dan cuma ada satu nilai: $y = 2$. Cukup!\n2. Cek (2) saja: $\\vert{}y - 2\\vert{} = 0$ hanya punya satu kemungkinan penyelesaian saat di dalamnya nol, yaitu $y = 2$. Cukup juga!\n\nJawaban: D. Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.\nJadi, kuncinya kenali ciri kuadrat sempurna dan nilai mutlak bernilai nol karena keduanya langsung mengunci variabel menjadi satu angka pasti.\n$\\text{Target:\\ Nilai\\ pasti\\ }y\\quad (y\\in \\mathbb{Z})$\n$\\text{Pernyataan\\ (1):\\ }y^{2}-4y+4=0\\implies (y-2)^{2}=0\\implies y-2=0\\implies y=2\\quad (\\text{Cukup,\\ nilai\\ tunggal})$\n$\\text{Pernyataan\\ (2):\\ }|{}y-2|{}=0\\implies y-2=0\\implies y=2\\quad (\\text{Cukup,\\ nilai\\ tunggal})$"
  },
  {
    "no": 5,
    "level": 1,
    "soal": "Sebuah toko roti menjual dua jenis paket hantaran, yaitu Paket A dan Paket B. Harga jual per kotak dan jumlah kotak yang terjual hari ini disajikan dalam tabel berikut.",
    "tabel": {
      "headers": [
        "Jenis Paket",
        "Harga per Kotak",
        "Jumlah Terjual (kotak)"
      ],
      "rows": [
        [
          "Paket A",
          "Rp120.000,00",
          "$x$"
        ],
        [
          "Paket B",
          "Rp180.000,00",
          "$y$"
        ]
      ]
    },
    "pertanyaan": "Berapakah total hasil penjualan kedua paket tersebut hari ini?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Selisih dua kali jumlah Paket A terjual dengan tiga kali jumlah Paket B terjual adalah 0.\n(2) Jika jumlah Paket A ditambah 6 kotak, maka perbandingannya terhadap jumlah Paket B menjadi 3 : 2.",
    "pilihan": {
      "a": "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.",
      "b": "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.",
      "c": "Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.",
      "d": "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.",
      "e": "Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."
    },
    "kunci": "e",
    "pembahasan": "Oke, coba kita lihat soal Kecukupan Data ini. Secara konsep Perbandingan Kuantitatif (PBK), kita cukup menguji kecukupan hubungan rasio dari dua data kuantitatif tanpa perlu repot menghitung total rupiahnya ($120.000x + 180.000y$) sampai selesai.\nCaranya, cek kecukupan tiap pernyataan pakai logika cepat:\n\n1. Cek (1) saja: $2x = 3y$ cuma ngasih rasio $x : y = 3 : 2$ tanpa angka pasti. Belum cukup!\n2. Cek (2) saja: $\\frac{x + 6}{y} = \\frac{3}{2}$ juga cuma satu perbandingan dengan dua variabel. Belum cukup!\n3. Gabungkan (1) dan (2): Nah, di (1) rasio awalnya $x : y = 3 : 2$, masa pas $x$ ditambah $6$ di (2) rasionya masih tetap $3 : 2$? Enggak mungkin, ya kan! Keduanya saling kontradiksi ($12 = 0$), jadi tidak ada solusi.\n\nJawaban: E. Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama.\nJadi, kuncinya pada soal kecukupan data jangan pernah menghitung sampai hasil akhir; cukup uji konsistensi rasionya untuk melihat apakah kedua data saling mengunci atau justru kontradiksi.\n$\\text{Target:\\ Total\\ Penjualan}=120.000x+180.000y\\quad (\\text{Cukup\\ cari\\ nilai\\ }x\\text{\\ dan\\ }y)$\n$\\text{Pernyataan\\ (1):\\ }2x-3y=0\\implies 2x=3y\\implies \\frac{x}{y}=\\frac{3}{2}\\quad (\\text{Tidak\\ cukup,\\ hanya\\ rasio})$\n$\\text{Pernyataan\\ (2):\\ }\\frac{x+6}{y}=\\frac{3}{2}\\implies 2(x+6)=3y\\implies 2x+12=3y\\quad (\\text{Tidak\\ cukup,\\ 1\\ persamaan\\ 2\\ variabel})$\n$\\text{Gabungan\\ (1)\\ dan\\ (2):}$\n$\\text{Substitusi\\ }2x=3y\\text{\\ ke\\ }2x+12=3y$\n$\\cancel{3y}+12=\\cancel{3y}$\n$12=0\\quad (\\text{Kontradiksi\\ /\\ Tidak\\ ada\\ solusi})$"
  }
];
