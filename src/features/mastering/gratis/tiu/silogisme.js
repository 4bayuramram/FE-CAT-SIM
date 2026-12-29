export default [
  {
    "no": 1,
    "level": 1,
    "soal": "Jika pintu dikunci dari dalam, maka alarm keamanan berbunyi. Saat ini alarm keamanan tidak berbunyi.\nKesimpulan yang tepat adalah ....",
    "pilihan": {
      "a": "Pintu dikunci dari dalam",
      "b": "Pintu tidak dikunci dari dalam",
      "c": "Alarm keamanan sedang rusak",
      "d": "Pintu dikunci dari luar",
      "e": "Tidak dapat disimpulkan"
    },
    "kunci": "b",
    "pembahasan": "Oke, coba kita lihat langsung ke inti soalnya. Di kalimat pertama ada kata \"Jika..., maka...\". Ini adalah pola syarat dan akibat yang pasti terjadi.\nLogikanya gini:\n\n• Syarat: Pintu dikunci dari dalam.\n• Akibat pasti: Alarm berbunyi.\n\nNah, fakta di kalimat kedua bilang alarmnya enggak bunyi. Berarti akibatnya batal. Kalau akibatnya enggak kejadian, mungkin enggak syaratnya dilakukan? Enggak mungkin. Kenapa? Karena kalau pintunya dikunci dari dalam, alarm pasti udah bunyi dari tadi.\nHati-hati sama jebakan opsi D (\"dikunci dari luar\"). Jangan mengarang cerita baru di luar teks soal. Kebalikan dari \"dikunci dari dalam\" itu cukup \"tidak dikunci dari dalam\".\nTriknya adalah: akibat batal, berarti sebabnya juga batal. Jadi, jawabannya langsung kelihatan dan terkunci di opsi B.\nEksekusi Logika Matematika\nMisalkan:\n\n• $p$ : Pintu dikunci dari dalam\n• $q$ : Alarm keamanan berbunyi\n\nSusunan Premis:\n\n• Premis 1: $p \\Rightarrow q$\n• Premis 2: $\\sim q$\n\nCoretan Eksekusi (Modus Tollens):\n\n1. Bentuk implikasi: $p \\Rightarrow q$\n2. Fakta negasi akibat: $\\sim q$\n3. Eliminasi variabel yang sama ($q$ dan $\\sim q$ saling menggugurkan syarat $p$):\n$p \\Rightarrow \\cancel{q}$\n$\\sim \\cancel{q}$\n$\\therefore \\sim p$\n\nHasil akhir:\n$\\sim p$ = Pintu tidak dikunci dari dalam (Opsi B).\nRangkuman Rumus Wajib Penarikan Kesimpulan dan Ekuivalensi\n\n1. Modus Ponens (Syarat terpenuhi, maka akibat terjadi)\n\n• Premis 1: $p \\Rightarrow q$\n• Premis 2: $p$\n• Kesimpulan: $\\therefore q$\n\n2. Modus Tollens (Akibat batal, maka syarat batal)\n\n• Premis 1: $p \\Rightarrow q$\n• Premis 2: $\\sim q$\n• Kesimpulan: $\\therefore \\sim p$\n\n3. Silogisme (Efek domino atau berantai, coret variabel penghubung yang sama)\n\n• Premis 1: $p \\Rightarrow \\cancel{q}$\n• Premis 2: $\\cancel{q} \\Rightarrow r$\n• Kesimpulan: $\\therefore p \\Rightarrow r$\n\n4. Ekuivalensi Implikasi (Mengubah bentuk \"Jika... maka...\" tanpa mengubah makna)\n\n• $p \\Rightarrow q \\equiv \\sim p \\lor q$ (Tidak p atau q)\n• $p \\Rightarrow q \\equiv \\sim q \\Rightarrow \\sim p$ (Kontraposisi: dibalik dan dinegasikan)\n\n5. Negasi / Ingkaran Majemuk (Hukum De Morgan dan Implikasi)\n\n• $\\sim (p \\land q) \\equiv \\sim p \\lor \\sim q$ (Ingkaran \"dan\" menjadi \"atau\")\n• $\\sim (p \\lor q) \\equiv \\sim p \\land \\sim q$ (Ingkaran \"atau\" menjadi \"dan\")\n• $\\sim (p \\Rightarrow q) \\equiv p \\land \\sim q$ (Syarat terjadi tapi akibat batal)"
  },
  {
    "no": 2,
    "level": 1,
    "soal": "Semua peserta rapat wajib mengenakan kartu identitas. Sebagian tamu undangan adalah peserta rapat.\nKesimpulan yang paling tepat adalah ....",
    "pilihan": {
      "a": "Semua tamu undangan wajib mengenakan kartu identitas",
      "b": "Sebagian tamu undangan tidak wajib mengenakan kartu identitas",
      "c": "Semua yang wajib mengenakan kartu identitas adalah tamu undangan",
      "d": "Sebagian tamu undangan wajib mengenakan kartu identitas",
      "e": "Tidak semua peserta rapat adalah tamu undangan"
    },
    "kunci": "d",
    "pembahasan": "Oke, kita naik level dari soal pertama. Kalau sebelumnya kita pegang aturan \"Jika..., maka...\", sekarang kita masuk ke kuantor (kata penunjuk jumlah: \"Semua\" dan \"Sebagian\").\nLogikanya nyambung persis sama soal pertama. Kalimat berawalan \"Semua\" itu artinya syarat mutlak (Jika peserta rapat, maka wajib pakai kartu identitas). Nah, kalimat kedua bilang ada \"Sebagian tamu undangan\" yang masuk jadi peserta rapat. Otomatis, aturan wajib pakai kartu identitas tadi langsung menempel ke sebagian tamu ini.\nTriknya ada dua:\n\n1. \"Sebagian\" selalu menang. Ketemu \"Semua\" dan \"Sebagian\", kesimpulannya pasti diawali kata \"Sebagian\" (Opsi A dan C langsung gugur).\n2. Coret kata yang kembar (\"peserta rapat\"), lalu gabungkan sisanya.\n\nHati-hati sama jebakan opsi B (\"Sebagian tidak wajib...\"). Enggak boleh ngarang nasib sisa tamu yang lain karena enggak dibahas di soal.\nSisa kalimat setelah dicoret adalah \"Sebagian tamu undangan wajib mengenakan kartu identitas\". Jawabannya langsung terkunci di opsi D.\nEksekusi Logika dan Coretan Cepat\nSusunan Premis:\n\n• Premis 1 (Semua = Syarat): Semua peserta rapat $\\rightarrow $ wajib pakai kartu identitas\n• Premis 2 (Sebagian = Irisan): Sebagian tamu undangan $=$ peserta rapat\n\nCoretan Eliminasi Kata Kembar:\n\n• Premis 1: Semua $\\cancel{\\text{peserta\\ rapat}}$ $\\rightarrow $ wajib pakai kartu identitas\n• Premis 2: Sebagian tamu undangan $=$ $\\cancel{\\text{peserta\\ rapat}}$\n\nHasil Gabung (Semua + Sebagian = Sebagian):\n\n• $\\therefore $ Sebagian tamu undangan wajib mengenakan kartu identitas (Opsi D).\n\nRangkuman Rumus Kuantor\n\n1. Kombinasi Kuantor (Silogisme)\n\n• Semua + Semua $\\rightarrow $ Semua\n• Semua + Sebagian $\\rightarrow $ Sebagian\n• Sebagian + Sebagian $\\rightarrow $ Tidak dapat disimpulkan\n\n2. Jembatan ke Soal Pertama\n\n• Semua $A$ adalah $B$ $\\equiv $ Jika $A$, maka $B$ ($A \\rightarrow B$)\n\n3. Ingkaran / Negasi Kuantor\n\n• Ingkaran \"Semua $A$ adalah $B$\" $\\equiv $ \"Sebagian / Ada $A$ bukan $B$\"\n• Ingkaran \"Sebagian / Ada $A$ adalah $B$\" $\\equiv $ \"Semua $A$ bukan $B$\""
  },
  {
    "no": 3,
    "level": 1,
    "soal": "Tidak semua pemain bola hebat berasal dari Brasil. Sebagian pemain bola hebat bermain di Liga Inggris.\nSaat ini, Raka tidak berasal dari Brasil.\nKesimpulan yang paling tepat adalah ....",
    "pilihan": {
      "a": "Raka bukan pemain bola hebat",
      "b": "Raka pasti pemain bola hebat",
      "c": "Raka tidak bermain di Liga Inggris",
      "d": "Sebagian pemain bola hebat berasal dari luar Brasil",
      "e": "Tidak dapat disimpulkan"
    },
    "kunci": "e",
    "pembahasan": "Oke, langsung aja kita bedah. Kalau masih ada yang jawab salah di soal ini dan pilih opsi A, C, atau D, berarti kalian masih kejebak dan perlu memahami lagi kapan hukum syarat dan kuantor itu berlaku.\nCoba perhatikan aturan dasarnya. Hukum penolakan akibat (Modus Tollens) itu hanya berlaku kalau kalimat pertamanya bersifat mutlak 100 persen (memakai pola \"Jika..., maka...\" atau kata \"Semua\"). Di pola mutlak, begitu akibatnya dibantah, syaratnya otomatis langsung gugur tanpa pengecualian.\nNah, di soal ini, kalimat pertamanya berbunyi \"Tidak semua pemain bola hebat berasal dari Brasil\". Dalam logika, makna \"Tidak semua\" itu adalah \"Sebagian\". Pintu pengecualian sudah dibuka lebar, artinya memang ada pemain hebat yang berasal dari luar Brasil. Kalimat ini bukan lagi aturan syarat mutlak.\nJadi, ketika ada fakta \"Raka tidak berasal dari Brasil\", kita enggak boleh langsung memvonis dia bukan pemain hebat (Opsi A salah). Bisa aja Raka memang pemain hebat yang kebetulan berasal dari luar Brasil. Karena status kehebatannya abu-abu, informasi soal Liga Inggris (Opsi C) juga otomatis putus. Hati-hati juga sama opsi D, itu cuma mengulang makna kalimat pertama tanpa melibatkan fakta Raka.\nPrinsip yang harus kalian pegang: Modus Tollens cuma tembus di kalimat mutlak (\"Jika..., maka...\" atau \"Semua\"), dan dua kalimat berawalan \"Sebagian\" enggak boleh dicoret kata kembarnya.\nJalur logikanya buntu total. Jadi, jawabannya terkunci di opsi E. Tidak dapat disimpulkan.\nEksekusi Logika dan Coretan Cepat\nSusunan Premis:\n\n• Premis 1 (Tidak semua = Sebagian): Sebagian Hebat = Brasil (dan Sebagian Hebat = $\\sim $ Brasil)\n• Premis 2 (Sebagian): Sebagian Hebat = Liga Inggris\n• Premis 3 (Fakta Counter): Raka = $\\sim $ Brasil\n\nCoretan Uji:\n\n1. Premis 1 (Sebagian) + Premis 3 ($\\sim $ Brasil) $\\rightarrow $ Gagal Modus Tollens (premis awal tidak bersifat mutlak $p \\Rightarrow q$).\n2. Premis 1 (Sebagian) + Premis 2 (Sebagian) $\\rightarrow $ Dilarang coret (Sebagian + Sebagian = Tidak dapat disimpulkan).\n\nHasil Akhir:\n$\\therefore $ Tidak dapat disimpulkan (Opsi E)."
  },
  {
    "no": 4,
    "level": 1,
    "soal": "Jika hujan turun deras, maka jalan raya tergenang banjir. Jika jalan raya tergenang banjir, maka arus lalu lintas dialihkan.\nSelain itu, jika jalan raya tergenang banjir, maka aktivitas pertokoan di sekitar jalan ditutup sementara.\nKesimpulan yang paling tepat dari pernyataan-pernyataan di atas adalah ....",
    "pilihan": {
      "a": "Jika arus lalu lintas dialihkan, maka aktivitas pertokoan di sekitar jalan ditutup sementara",
      "b": "Hujan tidak turun deras atau arus lalu lintas dialihkan",
      "c": "Jika hujan turun deras, maka arus lalu lintas tidak dialihkan",
      "d": "Hujan turun deras dan arus lalu lintas tidak dialihkan",
      "e": "Jika aktivitas pertokoan di sekitar jalan ditutup sementara, maka hujan turun deras"
    },
    "kunci": "b",
    "pembahasan": "Coba perhatikan tiga informasi yang dikasih di soal:\n\n1. Jika hujan turun deras $\\rightarrow $ jalan raya tergenang banjir.\n2. Jika jalan raya tergenang banjir $\\rightarrow $ arus lalu lintas dialihkan.\n3. Jika jalan raya tergenang banjir $\\rightarrow $ aktivitas pertokoan ditutup sementara.\n\nLihat kalimat kedua dan ketiga. Keduanya sama-sama berawal dari \"jalan raya tergenang banjir\". Ini jebakan cabang panah. Kalau satu sebab memicu dua akibat berbeda, kita enggak boleh nyambungin kedua akibat itu secara langsung (Opsi A salah). Jadi, kalimat ketiga cuma pengecoh.\nFokus ke jalur utama di kalimat satu dan dua. Ada jembatan kembar \"jalan raya tergenang banjir\", tinggal kita coret aja penghubungnya. Kesimpulan langsungnya adalah: \"Jika hujan turun deras, maka arus lalu lintas dialihkan.\"\nKarena kalimat itu enggak ada di pilihan ganda, kita pakai trik ekuivalensi. Bentuk \"Jika $P$, maka $Q$\" punya kembaran yang maknanya 100 persen sama, yaitu \"Bukan $P$ atau $Q$\" (atau dibalik jadi \"Jika bukan $Q$, maka bukan $P$\").\nCek jebakan opsi lainnya:\n\n• Opsi C salah karena akibatnya malah diingkari (\"tidak dialihkan\").\n• Opsi D itu ingkaran/negasi (lawan kata), bukan ekuivalensi.\n• Opsi E arah panahnya terbalik (toko tutup belum tentu karena hujan deras).\n\nLihat Opsi B: \"Hujan tidak turun deras atau arus lalu lintas dialihkan.\" Ini persis memakai rumus kembaran \"Bukan $P$ atau $Q$\".\nJadi, jawabannya terkunci di opsi B.\nEksekusi Logika dan Coretan Cepat\nMisalkan:\n\n• $p$ : Hujan turun deras\n• $q$ : Jalan raya tergenang banjir\n• $r$ : Arus lalu lintas dialihkan\n• $s$ : Aktivitas pertokoan di sekitar jalan ditutup sementara\n\nLangkah 1: Eksekusi Silogisme Jalur Utama (Coret Jembatan Kembar $q$)\n\n• Premis 1: $p \\Rightarrow \\cancel{q}$\n• Premis 2: $\\cancel{q} \\Rightarrow r$\n• Kesimpulan Awal: $p \\Rightarrow r$\n\nLangkah 2: Ubah ke Bentuk Ekuivalensi\nGunakan rumus: $p \\Rightarrow r \\equiv \\sim p \\lor r$\n\n• $\\sim p$ : Hujan tidak turun deras\n• $\\lor $ : atau\n• $r$ : Arus lalu lintas dialihkan\n\nLangkah 3: Cek Distraktor Opsi\n\n• Opsi A: $r \\Rightarrow s$ $\\rightarrow $ Salah (dua akibat bercabang tidak bisa dihubungkan).\n• Opsi B: $\\sim p \\lor r$ $\\rightarrow $ Benar (sesuai hasil ekuivalensi).\n• Opsi C: $p \\Rightarrow \\sim r$ $\\rightarrow $ Salah (akibat berubah negatif).\n• Opsi D: $p \\land \\sim r$ $\\rightarrow $ Salah (bentuk negasi/ingkaran $\\sim(p \\Rightarrow r)$).\n• Opsi E: $s \\Rightarrow p$ $\\rightarrow $ Salah (arah implikasi terbalik).\n\nHasil Akhir:\n$\\therefore \\sim p \\lor r$ (Opsi B)."
  },
  {
    "no": 5,
    "level": 1,
    "soal": "Instansi pusat akan memberlakukan sistem kerja jarak jauh (work from anywhere) atau menambah jam lembur pegawai apabila server utama mengalami gangguan pemeliharaan. Pada hari ini, server utama mengalami gangguan pemeliharaan, tetapi instansi pusat tidak memberlakukan sistem kerja jarak jauh. Simpulan yang paling tepat adalah ...",
    "pilihan": {
      "a": "Server utama tidak mengalami gangguan pemeliharaan pada hari ini.",
      "b": "Instansi pusat tidak menambah jam lembur pegawai.",
      "c": "Sebagian pegawai tetap bekerja dari kantor tanpa tambahan jam lembur.",
      "d": "Instansi pusat menambah jam lembur pegawai.",
      "e": "Tidak dapat ditarik simpulan yang pasti mengenai penambahan jam lembur pegawai."
    },
    "kunci": "d",
    "pembahasan": "Pembahasan menyusul.",
    "cara_cepat": ""
  }
];
