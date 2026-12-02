import type { Question } from '../types/quiz';

export const QUESTIONS_PART_1: Question[] = [
  {
    id: 1,
    group: 'A',
    subtopic: 'Unsur-unsur Kubus dan Balok',
    hotsType: 'Penalaran Konseptual',
    contextIntro:
      'Pada pelajaran prakarya di SMP Negeri 37 Batam, siswa membuat kerangka kubus $ABCD.EFGH$ menggunakan lidi dan plastisin untuk memahami unsur-unsur bangun ruang sisi datar.',
    questionText:
      'Perhatikan gambar kubus $ABCD.EFGH$ di atas dan empat pernyataan siswa berikut:\n(1) Kubus memiliki 6 sisi berbentuk persegi yang saling kongruen.\n(2) Terdapat 12 diagonal bidang yang seluruhnya sama panjang.\n(3) Kubus memiliki 6 diagonal ruang yang berpotongan di satu titik.\n(4) Terdapat 6 bidang diagonal berbentuk persegi panjang.\nPernyataan yang benar adalah ....',
    stimulus: {
      type: 'geometry',
      title: 'Diagram Kubus ABCD.EFGH',
      variant: {
        shape: 'cube',
        labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        edgeLabel: 's',
        highlightEdges: 'none',
        caption: 'Kubus dengan alas ABCD dan tutup EFGH',
      },
    },
    options: [
      '(1), (2), dan (3)',
      '(1), (2), dan (4)',
      '(1), (3), dan (4)',
      '(2), (3), dan (4)',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Kubus adalah bangun ruang sisi datar yang dibatasi oleh 6 sisi berbentuk persegi yang kongruen. Unsur-unsur kubus meliputi sisi, rusuk, titik sudut, diagonal bidang, diagonal ruang, dan bidang diagonal.',
      B_diketahui: [
        'Bangun ruang berupa kubus $ABCD.EFGH$',
        'Empat pernyataan tentang jumlah sisi, diagonal bidang, diagonal ruang, dan bidang diagonal',
      ],
      C_ditanyakan: 'Kombinasi pernyataan yang bernilai benar mengenai unsur-unsur kubus.',
      D_rumus: [
        'Jumlah sisi kubus $= 6$ persegi kongruen',
        'Jumlah rusuk $= 12$, titik sudut $= 8$',
        'Jumlah diagonal bidang $= 12$ ($s\\sqrt{2}$)',
        'Jumlah diagonal ruang $= 4$ ($s\\sqrt{3}$)',
        'Jumlah bidang diagonal $= 6$ persegi panjang',
      ],
      E_penyelesaian: [
        'Pernyataan (1) benar karena seluruh 6 sisi kubus berbentuk persegi dengan ukuran sama.',
        'Pernyataan (2) benar karena setiap sisi memiliki 2 diagonal bidang, sehingga total ada $6 \\times 2 = 12$ diagonal bidang sepanjang $s\\sqrt{2}$.',
        'Pernyataan (3) salah karena kubus hanya memiliki 4 diagonal ruang ($AG, BH, CE, DF$), bukan 6.',
        'Pernyataan (4) benar karena kubus memiliki 6 bidang diagonal berbentuk persegi panjang ($ACGE, BDHF, ABGH, CDEF, ADGF, BCHE$).',
      ],
      F_hasilAkhir: 'Pernyataan yang benar adalah (1), (2), dan (4).',
      G_highlight: {
        rumusUtama: '$6\\text{ sisi},\\ 12\\text{ rusuk},\\ 8\\text{ titik sudut},\\ 12\\text{ diagonal bidang},\\ 4\\text{ diagonal ruang},\\ 6\\text{ bidang diagonal}$',
        keteranganSimbol: ['$s$ = panjang rusuk kubus'],
        kondisiPenggunaan: 'Berlaku untuk semua kubus beraturan dengan panjang rusuk sama.',
        kesalahanUmum: 'Sering tertukar antara jumlah diagonal ruang (4) dan jumlah bidang diagonal (6).',
      },
    },
  },
  {
    id: 2,
    group: 'A',
    subtopic: 'Rusuk Vertikal dan Horizontal',
    hotsType: 'Analisis Struktur Geometri',
    contextIntro:
      'Seorang siswa merancang kerangka etalase kaca berbentuk balok $ABCD.EFGH$ dengan panjang $AB = 15\\text{ cm}$, lebar $BC = 8\\text{ cm}$, dan tinggi $CG = 10\\text{ cm}$.',
    questionText:
      'Berdasarkan orientasi gambar balok $ABCD.EFGH$, manakah himpunan seluruh rusuk vertikal dan berapakah selisih total panjang rusuk horizontal terhadap total panjang rusuk vertikal?',
    stimulus: {
      type: 'geometry',
      title: 'Kerangka Balok ABCD.EFGH',
      variant: {
        shape: 'cuboid',
        labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        dimP: '15 cm',
        dimL: '8 cm',
        dimT: '10 cm',
        highlightEdges: 'vertical',
        caption: 'Rusuk berwarna gelap menunjukkan rusuk vertikal (tegak)',
      },
    },
    options: [
      'Rusuk vertikal $\\{AE, BF, CG, DH\\}$; selisih $52\\text{ cm}$',
      'Rusuk vertikal $\\{AE, BF, CG, DH\\}$; selisih $42\\text{ cm}$',
      'Rusuk vertikal $\\{AB, CD, EF, GH\\}$; selisih $52\\text{ cm}$',
      'Rusuk vertikal $\\{AD, BC, EH, FG\\}$; selisih $32\\text{ cm}$',
    ],
    correctIndex: 0,
    explanation: {
      A_konsepDasar:
        'Pada posisi balok tegak dengan alas $ABCD$ dan tutup $EFGH$, rusuk vertikal adalah rusuk yang berdiri tegak lurus terhadap bidang alas, sedangkan rusuk horizontal adalah rusuk-rusuk penyusun alas dan tutup.',
      B_diketahui: [
        'Panjang balok ($AB = CD = EF = GH$) $= 15\\text{ cm}$',
        'Lebar balok ($BC = AD = FG = EH$) $= 8\\text{ cm}$',
        'Tinggi balok ($AE = BF = CG = DH$) $= 10\\text{ cm}$',
      ],
      C_ditanyakan: 'Himpunan rusuk vertikal dan selisih total panjang rusuk horizontal dengan total panjang rusuk vertikal.',
      D_rumus: [
        'Total panjang rusuk vertikal $= 4 \\times t$',
        'Total panjang rusuk horizontal $= 4 \\times (p + l)$',
      ],
      E_penyelesaian: [
        'Rusuk vertikal adalah rusuk yang menghubungkan titik sudut alas dan tutup secara tegak: $\\{AE, BF, CG, DH\\}$.',
        'Total panjang rusuk vertikal $= 4 \\times 10 = 40\\text{ cm}$.',
        'Rusuk horizontal terdiri atas 4 rusuk panjang dan 4 rusuk lebar: $4(15 + 8) = 4 \\times 23 = 92\\text{ cm}$.',
        'Selisih $= 92 - 40 = 52\\text{ cm}$.',
      ],
      F_hasilAkhir: 'Rusuk vertikal $\\{AE, BF, CG, DH\\}$ dengan selisih $52\\text{ cm}$.',
      G_highlight: {
        rumusUtama: '$\\text{Selisih} = 4(p + l) - 4t$',
        keteranganSimbol: ['$p$ = panjang', '$l$ = lebar', '$t$ = tinggi'],
        kondisiPenggunaan: 'Digunakan ketika balok diletakkan mendatar pada alasnya.',
        kesalahanUmum: 'Hanya menghitung 2 rusuk panjang dan 2 rusuk lebar sehingga lupa mengalikan 4.',
      },
    },
  },
  {
    id: 3,
    group: 'A',
    subtopic: 'Diagonal Bidang dan Diagonal Ruang',
    hotsType: 'Pemecahan Masalah Spasial',
    contextIntro:
      'Sebuah kotak penyimpanan alat praktikum berbentuk balok tertutup memiliki ukuran dalam $p = 12\\text{ cm}$, $l = 9\\text{ cm}$, dan $t = 8\\text{ cm}$.',
    questionText:
      'Seorang petugas laboratorium ingin menyimpan sebatang penggaris besi lurus ke dalam kotak tertutup tersebut tanpa membengkokkannya. Panjang maksimal penggaris yang dapat dimuat adalah ....',
    stimulus: {
      type: 'geometry',
      title: 'Diagonal Ruang Kotak Balok',
      variant: {
        shape: 'cuboid',
        labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        dimP: '12 cm',
        dimL: '9 cm',
        dimT: '8 cm',
        showSpaceDiagonal: ['A', 'G'],
        caption: 'Ruas garis AG menunjukkan posisi terjauh di dalam kotak',
      },
    },
    options: ['$15\\text{ cm}$', '$17\\text{ cm}$', '$19\\text{ cm}$', '$21\\text{ cm}$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Jarak terjauh antara dua titik di dalam ruang balok adalah panjang diagonal ruangnya (misalnya $AG$). Diagonal ruang dihitung menggunakan Teorema Pythagoras dua tahap.',
      B_diketahui: ['$p = 12\\text{ cm}$', '$l = 9\\text{ cm}$', '$t = 8\\text{ cm}$'],
      C_ditanyakan: 'Panjang diagonal ruang balok ($d_r$).',
      D_rumus: ['$d_r = \\sqrt{p^2 + l^2 + t^2}$'],
      E_penyelesaian: [
        'Hitung dahulu panjang diagonal bidang alas $AC = \\sqrt{p^2 + l^2} = \\sqrt{12^2 + 9^2} = \\sqrt{144 + 81} = \\sqrt{225} = 15\\text{ cm}$.',
        'Segitiga $ACG$ siku-siku di $C$, sehingga $AG = \\sqrt{AC^2 + CG^2}$.',
        '$AG = \\sqrt{15^2 + 8^2} = \\sqrt{225 + 64} = \\sqrt{289} = 17\\text{ cm}$.',
      ],
      F_hasilAkhir: 'Panjang maksimal penggaris adalah $17\\text{ cm}$.',
      G_highlight: {
        rumusUtama: '$d_r = \\sqrt{p^2 + l^2 + t^2}$',
        keteranganSimbol: ['$d_r$ = diagonal ruang', '$p, l, t$ = panjang, lebar, tinggi balok'],
        kondisiPenggunaan: 'Mencari ruas garis lurus terpanjang di dalam balok.',
        kesalahanUmum: 'Berhenti pada diagonal bidang alas ($15\\text{ cm}$) tanpa memasukkan tinggi $t$.',
      },
    },
  },
  {
    id: 4,
    group: 'A',
    subtopic: 'Bagian Bangun Ruang yang Diarsir',
    hotsType: 'Analisis Luas Bidang Diagonal',
    contextIntro:
      'Sebuah kubus $ABCD.EFGH$ memiliki panjang rusuk $10\\text{ cm}$. Bidang di dalam kubus yang dibatasi oleh diagonal alas $AC$, diagonal tutup $EG$, serta rusuk tegak $AE$ dan $CG$ diberi arsiran.',
    questionText:
      'Berdasarkan gambar kubus $ABCD.EFGH$ tersebut, berapakah luas daerah $ACGE$ yang diarsir?',
    stimulus: {
      type: 'geometry',
      title: 'Bidang Diarsir ACGE pada Kubus',
      variant: {
        shape: 'cube',
        labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        edgeLabel: '10 cm',
        shadedFace: 'diagonal-plane',
        caption: 'Bidang diagonal ACGE yang diarsir di dalam kubus',
      },
    },
    options: [
      '$100\\text{ cm}^2$',
      '$100\\sqrt{2}\\text{ cm}^2$',
      '$100\\sqrt{3}\\text{ cm}^2$',
      '$200\\text{ cm}^2$',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Daerah yang diarsir adalah bidang diagonal $ACGE$ yang berbentuk persegi panjang dengan panjang sama dengan diagonal bidang kubus ($AC$) dan lebar sama dengan rusuk kubus ($CG$).',
      B_diketahui: ['Panjang rusuk kubus $s = 10\\text{ cm}$'],
      C_ditanyakan: 'Luas bidang diagonal $ACGE$.',
      D_rumus: [
        'Diagonal bidang alas: $AC = s\\sqrt{2}$',
        'Luas persegi panjang $ACGE = AC \\times CG$',
      ],
      E_penyelesaian: [
        'Tentukan panjang diagonal alas $AC = \\sqrt{10^2 + 10^2} = \\sqrt{200} = 10\\sqrt{2}\\text{ cm}$.',
        'Tinggi bidang yang diarsir adalah $CG = s = 10\\text{ cm}$.',
        'Luas $ACGE = 10\\sqrt{2} \\times 10 = 100\\sqrt{2}\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Luas daerah yang diarsir adalah $100\\sqrt{2}\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$L_{\\text{bidang diagonal}} = s^2\\sqrt{2}$',
        keteranganSimbol: ['$s$ = panjang rusuk kubus'],
        kondisiPenggunaan: 'Menghitung luas bidang yang dibentuk dua rusuk berhadapan dan dua diagonal bidang.',
        kesalahanUmum: 'Menganggap bidang diagonal berbentuk persegi dengan luas $s^2 = 100\\text{ cm}^2$.',
      },
    },
  },
  {
    id: 5,
    group: 'A',
    subtopic: 'Luas Permukaan Kubus',
    hotsType: 'Analisis Multi-Langkah (Volume ke Luas)',
    contextIntro:
      'Siswa kelas IX membuat kotak hiasan berbentuk kubus tanpa tutup dari papan kayu tipis. Kotak tersebut dirancang agar memiliki kapasitas tepat $1.728\\text{ cm}^3$.',
    questionText:
      'Jika seluruh permukaan luar kotak (tanpa tutup) akan dilapisi stiker bermotif, berapakah luas stiker minimal yang diperlukan?',
    stimulus: {
      type: 'geometry',
      title: 'Kotak Kubus Tanpa Tutup',
      variant: {
        shape: 'cube',
        labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        edgeLabel: 's = ?',
        shadedFace: 'top',
        caption: 'Volume kotak = 1.728 cm³, bagian atas terbuka tanpa tutup',
      },
    },
    options: ['$576\\text{ cm}^2$', '$720\\text{ cm}^2$', '$864\\text{ cm}^2$', '$1.008\\text{ cm}^2$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Untuk mencari luas permukaan kubus tanpa tutup, tentukan dahulu panjang rusuk $s$ dari volume kubus, kemudian hitung luas 5 buah sisi persegi (alas dan 4 sisi tegak).',
      B_diketahui: ['Volume kubus $V = 1.728\\text{ cm}^3$', 'Kubus terbuka di bagian atas (tanpa tutup)'],
      C_ditanyakan: 'Luas permukaan kubus tanpa tutup.',
      D_rumus: ['$V = s^3 \\Rightarrow s = \\sqrt[3]{V}$', '$L_{\\text{tanpa tutup}} = 5 \\times s^2$'],
      E_penyelesaian: [
        'Cari panjang rusuk: $s = \\sqrt[3]{1.728} = 12\\text{ cm}$ (karena $12 \\times 12 \\times 12 = 1.728$).',
        'Karena kotak tidak memiliki tutup, jumlah sisinya hanya 5 buah persegi.',
        'Luas stiker minimal $= 5 \\times 12^2 = 5 \\times 144 = 720\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Luas stiker minimal yang diperlukan adalah $720\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$L_{\\text{kubus tanpa tutup}} = 5s^2$',
        keteranganSimbol: ['$s$ = panjang rusuk kubus'],
        kondisiPenggunaan: 'Gunakan faktor $5$ untuk kubus tanpa tutup, dan $6$ untuk kubus tertutup.',
        kesalahanUmum: 'Langsung memakai rumus $6s^2 = 864\\text{ cm}^2$ tanpa membaca syarat tanpa tutup.',
      },
    },
  },
  {
    id: 6,
    group: 'A',
    subtopic: 'Volume Kubus',
    hotsType: 'Perbandingan Skala Volume',
    contextIntro:
      'Di rumah sakit hewan terdapat dua bak penampungan air berbentuk kubus. Bak A memiliki panjang rusuk $60\\text{ cm}$, sedangkan panjang rusuk Bak B adalah $1{,}5$ kali panjang rusuk Bak A.',
    questionText:
      'Apabila kedua bak diisi air sampai penuh, berapakah selisih volume air di Bak B dan Bak A dalam satuan liter? ($1\\text{ liter} = 1.000\\text{ cm}^3$)',
    stimulus: {
      type: 'case-card',
      title: 'Spesifikasi Dua Bak Kubus',
      cards: [
        {
          heading: 'Bak A (Standar)',
          rows: [
            { label: 'Bentuk', value: 'Kubus penuh' },
            { label: 'Panjang rusuk', value: '60 cm' },
          ],
        },
        {
          heading: 'Bak B (Besar)',
          rows: [
            { label: 'Bentuk', value: 'Kubus penuh' },
            { label: 'Panjang rusuk', value: '1,5 × rusuk Bak A' },
          ],
        },
      ],
    },
    options: ['$108\\text{ liter}$', '$324\\text{ liter}$', '$513\\text{ liter}$', '$729\\text{ liter}$'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Jika panjang rusuk kubus diperbesar $k$ kali, maka volumenya bertambah menjadi $k^3$ kali volume semula. Pengubahan satuan dari $\\text{cm}^3$ ke liter ($\\text{dm}^3$) dilakukan dengan membagi $1.000$.',
      B_diketahui: [
        'Rusuk Bak A ($s_A$) $= 60\\text{ cm} = 6\\text{ dm}$',
        'Rusuk Bak B ($s_B$) $= 1{,}5 \\times 60 = 90\\text{ cm} = 9\\text{ dm}$',
      ],
      C_ditanyakan: 'Selisih volume kedua bak dalam liter ($V_B - V_A$).',
      D_rumus: ['$V = s^3$', '$1\\text{ liter} = 1\\text{ dm}^3 = 1.000\\text{ cm}^3$'],
      E_penyelesaian: [
        'Hitung volume Bak A: $V_A = 6^3 = 216\\text{ dm}^3 = 216\\text{ liter}$.',
        'Hitung volume Bak B: $V_B = 9^3 = 729\\text{ dm}^3 = 729\\text{ liter}$.',
        'Selisih volume $= 729 - 216 = 513\\text{ liter}$.',
      ],
      F_hasilAkhir: 'Selisih volume air kedua bak adalah $513\\text{ liter}$.',
      G_highlight: {
        rumusUtama: '$V_B - V_A = s_B^3 - s_A^3$',
        keteranganSimbol: ['$s_A, s_B$ = panjang rusuk masing-masing kubus'],
        kondisiPenggunaan: 'Mengubah $\\text{cm}$ ke $\\text{dm}$ lebih awal mempermudah perhitungan satuan liter.',
        kesalahanUmum: 'Mengalikan volume Bak A dengan $1{,}5$ ($324\\text{ liter}$), padahal volume berskala pangkat tiga ($1{,}5^3 = 3{,}375$).',
      },
    },
  },
  {
    id: 7,
    group: 'A',
    subtopic: 'Luas Permukaan Balok',
    hotsType: 'Penerapan Biaya Permukaan',
    contextIntro:
      'Sebuah balok kayu dekoratif berukuran panjang $24\\text{ cm}$, lebar $10\\text{ cm}$, dan tinggi $8\\text{ cm}$ akan dicat seluruh permukaannya dengan pelapis antiair.',
    questionText:
      'Jika biaya pengecatan adalah Rp250 untuk setiap $\\text{cm}^2$, berapakah total biaya yang harus dikeluarkan untuk mengecat seluruh permukaan 1 balok tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Balok Kayu Dekoratif',
      variant: {
        shape: 'cuboid',
        labels: ['P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W'],
        dimP: '24 cm',
        dimL: '10 cm',
        dimT: '8 cm',
        caption: 'Seluruh 6 sisi balok akan dilapisi cat antiair',
      },
    },
    options: ['Rp128.000', 'Rp224.000', 'Rp256.000', 'Rp480.000'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Luas permukaan balok adalah jumlah luas ketiga pasang sisi berhadapan. Total biaya diperoleh dengan mengalikan luas permukaan dengan tarif per $\\text{cm}^2$.',
      B_diketahui: ['$p = 24\\text{ cm}$', '$l = 10\\text{ cm}$', '$t = 8\\text{ cm}$', 'Tarif cat $= \\text{Rp}250/\\text{cm}^2$'],
      C_ditanyakan: 'Total biaya pengecatan seluruh permukaan balok.',
      D_rumus: ['$L = 2(pl + pt + lt)$', '$\\text{Biaya} = L \\times \\text{tarif}$'],
      E_penyelesaian: [
        'Hitung luas pasangan sisi: $pl = 24 \\times 10 = 240$, $pt = 24 \\times 8 = 192$, $lt = 10 \\times 8 = 80$.',
        'Jumlah ketiga luas $= 240 + 192 + 80 = 512\\text{ cm}^2$.',
        'Luas permukaan balok $= 2 \\times 512 = 1.024\\text{ cm}^2$.',
        'Total biaya $= 1.024 \\times \\text{Rp}250 = \\text{Rp}256.000$.',
      ],
      F_hasilAkhir: 'Total biaya pengecatan adalah Rp256.000.',
      G_highlight: {
        rumusUtama: '$L_{\\text{balok}} = 2(pl + pt + lt)$',
        keteranganSimbol: ['$p$ = panjang', '$l$ = lebar', '$t$ = tinggi'],
        kondisiPenggunaan: 'Digunakan untuk balok tertutup lengkap 6 sisi.',
        kesalahanUmum: 'Lupa mengalikan 2 pada $(pl + pt + lt)$ sehingga hanya memperoleh Rp128.000.',
      },
    },
  },
  {
    id: 8,
    group: 'A',
    subtopic: 'Volume Balok',
    hotsType: 'Pemecahan Masalah Kontekstual',
    contextIntro:
      'Sebuah akuarium kaca berbentuk balok memiliki panjang $80\\text{ cm}$, lebar $50\\text{ cm}$, dan tinggi $60\\text{ cm}$. Saat ini akuarium sudah berisi air setinggi $45\\text{ cm}$.',
    questionText:
      'Untuk keamanan agar air tidak tumpah saat ikan bergerak, air hanya akan diisi hingga ketinggian $5\\text{ cm}$ di bawah tepi atas akuarium. Berapa liter air tambahan yang perlu dituangkan?',
    stimulus: {
      type: 'geometry',
      title: 'Akuarium Balok Terisi Sebagian',
      variant: {
        shape: 'cuboid',
        labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        dimP: '80 cm',
        dimL: '50 cm',
        dimT: '60 cm',
        waterLevelLabel: 'Air awal: 45 cm',
        openTop: true,
        caption: 'Batas isi aman: 5 cm di bawah bibir atas akuarium',
      },
    },
    options: ['$40\\text{ liter}$', '$60\\text{ liter}$', '$180\\text{ liter}$', '$220\\text{ liter}$'],
    correctIndex: 0,
    explanation: {
      A_konsepDasar:
        'Pertambahan volume air di dalam balok bergantung pada luas alas dikalikan selisih ketinggian air yang ingin dicapai terhadap tinggi air mula-mula.',
      B_diketahui: [
        '$p = 80\\text{ cm}$, $l = 50\\text{ cm}$, $t_{\\text{akuarium}} = 60\\text{ cm}$',
        'Tinggi air awal $= 45\\text{ cm}$',
        'Batas aman: $5\\text{ cm}$ di bawah tepi atas',
      ],
      C_ditanyakan: 'Volume air tambahan dalam satuan liter.',
      D_rumus: ['$t_{\\text{target}} = t_{\\text{akuarium}} - 5$', '$\\Delta V = p \\times l \\times (t_{\\text{target}} - t_{\\text{awal}})$'],
      E_penyelesaian: [
        'Tentukan ketinggian air target: $t_{\\text{target}} = 60 - 5 = 55\\text{ cm}$.',
        'Kenaikan tinggi air yang dibutuhkan: $\\Delta t = 55 - 45 = 10\\text{ cm}$.',
        'Volume tambahan: $\\Delta V = 80 \\times 50 \\times 10 = 40.000\\text{ cm}^3$.',
        'Konversi ke liter: $40.000 : 1.000 = 40\\text{ liter}$.',
      ],
      F_hasilAkhir: 'Air tambahan yang perlu dituangkan adalah $40\\text{ liter}$.',
      G_highlight: {
        rumusUtama: '$\\Delta V = p \\times l \\times \\Delta t$',
        keteranganSimbol: ['$\\Delta V$ = tambahan volume', '$\\Delta t$ = kenaikan tinggi air'],
        kondisiPenggunaan: 'Lebih efisien menghitung langsung dari selisih tinggi daripada menghitung dua volume terpisah.',
        kesalahanUmum: 'Mengisi air sampai $60\\text{ cm}$ penuh ($60\\text{ liter}$) dan mengabaikan batas $5\\text{ cm}$.',
      },
    },
  },
  {
    id: 9,
    group: 'A',
    subtopic: 'Penerapan Luas Permukaan dalam Pembuatan Kotak',
    hotsType: 'Optimalisasi Bahan & Pengambilan Keputusan',
    contextIntro:
      'Seorang pengrajin di Batam memproduksi kotak kemasan tertutup berbentuk balok berukuran $30\\text{ cm} \\times 20\\text{ cm} \\times 15\\text{ cm}$. Untuk setiap kotak, diperlukan tambahan $10\\%$ bahan karton sebagai lipatan lem.',
    questionText:
      'Jika pengrajin tersebut memiliki 2 lembar karton besar berukuran masing-masing $100\\text{ cm} \\times 80\\text{ cm}$, berapa maksimal kotak utuh yang dapat dibuat?',
    stimulus: {
      type: 'case-card',
      title: 'Data Produksi Kotak Kemasan',
      cards: [
        {
          heading: 'Kebutuhan 1 Kotak Balok',
          rows: [
            { label: 'Ukuran', value: '30 cm × 20 cm × 15 cm' },
            { label: 'Tipe', value: 'Tertutup penuh (6 sisi)' },
            { label: 'Lipatan lem', value: '+10% dari luas permukaan' },
          ],
        },
        {
          heading: 'Stok Karton Tersedia',
          rows: [
            { label: 'Jumlah lembar', value: '2 lembar' },
            { label: 'Ukuran/lembar', value: '100 cm × 80 cm' },
          ],
        },
      ],
    },
    options: ['4 kotak', '5 kotak', '6 kotak', '7 kotak'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Hitung luas permukaan satu kotak ditambah $10\\%$ untuk lipatan, lalu bandingkan total luas bahan yang tersedia dengan kebutuhan per kotak.',
      B_diketahui: [
        'Ukuran kotak: $p = 30\\text{ cm}$, $l = 20\\text{ cm}$, $t = 15\\text{ cm}$',
        'Tambahan bahan $= 10\\%$ per kotak',
        'Stok bahan $= 2$ lembar ukuran $100\\text{ cm} \\times 80\\text{ cm}$',
      ],
      C_ditanyakan: 'Jumlah maksimal kotak utuh yang dapat dibuat.',
      D_rumus: [
        '$L_{\\text{kotak}} = 2(pl + pt + lt)$',
        '$L_{\\text{pakai}} = 110\\% \\times L_{\\text{kotak}}$',
      ],
      E_penyelesaian: [
        'Luas permukaan 1 kotak $= 2(30\\cdot 20 + 30\\cdot 15 + 20\\cdot 15) = 2(600 + 450 + 300) = 2(1.350) = 2.700\\text{ cm}^2$.',
        'Tambahan $10\\%$ untuk lipatan $= 10\\% \\times 2.700 = 270\\text{ cm}^2$.',
        'Kebutuhan total 1 kotak $= 2.700 + 270 = 2.970\\text{ cm}^2$.',
        'Total luas 2 lembar karton $= 2 \\times 100 \\times 80 = 16.000\\text{ cm}^2$.',
        'Banyak kotak $= 16.000 : 2.970 \\approx 5{,}38$. Karena harus kotak utuh, maksimal dibuat 5 kotak ($5 \\times 2.970 = 14.850\\text{ cm}^2$).',
      ],
      F_hasilAkhir: 'Maksimal kotak utuh yang dapat dibuat adalah 5 kotak.',
      G_highlight: {
        rumusUtama: '$N_{\\text{maks}} = \\lfloor L_{\\text{tersedia}} \\div (1{,}1 \\times L_{\\text{balok}}) \\rfloor$',
        keteranganSimbol: ['$\\lfloor \\cdot \\rfloor$ = pembulatan ke bawah untuk benda utuh'],
        kondisiPenggunaan: 'Masalah optimasi bahan fisik selalu dibulatkan ke bawah karena sisa bahan tidak cukup membuat 1 unit utuh.',
        kesalahanUmum: 'Membulatkan $5{,}38$ ke atas menjadi 6 atau lupa menambahkan $10\\%$ lipatan.',
      },
    },
  },
  {
    id: 10,
    group: 'A',
    subtopic: 'Karakteristik dan Unsur Prisma',
    hotsType: 'Analisis Konsep Bangun Ruang',
    contextIntro:
      'Sebuah kemasan cokelat berbentuk prisma segi enam beraturan $ABCDEF.GHIJKL$ seperti ditunjukkan pada diagram.',
    questionText:
      'Manakah analisis karakteristik yang PALING TEPAT mengenai prisma tegak segi enam beraturan tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Prisma Segi Enam Beraturan',
      variant: {
        shape: 'hex-prism',
        baseSideLabel: 's',
        heightLabel: 't',
        highlightTopBottom: true,
        caption: 'Bidang alas dan tutup sejajar serta kongruen',
      },
    },
    options: [
      'Memiliki 6 sisi tegak berbentuk segitiga sama kaki dan 2 sisi alas-tutup berbentuk segi enam.',
      'Memiliki 8 sisi total dengan 6 sisi tegak berbentuk persegi panjang serta semua rusuk tegak sejajar dan sama panjang.',
      'Memiliki 12 rusuk dan 12 titik sudut dengan sisi alas dan sisi tutup yang saling berpotongan.',
      'Memiliki 18 rusuk dengan semua rusuknya harus memiliki panjang yang sama.',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Prisma tegak segi-$n$ adalah bangun ruang yang dibatasi oleh dua bidang sejajar dan kongruen berbentuk segi-$n$ (alas dan tutup) serta $n$ sisi tegak berbentuk persegi panjang.',
      B_diketahui: ['Bangun ruang berupa prisma tegak segi enam beraturan ($n = 6$)'],
      C_ditanyakan: 'Pernyataan karakteristik prisma segi enam yang paling tepat.',
      D_rumus: [
        'Banyak sisi $= n + 2 = 6 + 2 = 8$',
        'Banyak rusuk $= 3n = 3(6) = 18$',
        'Banyak titik sudut $= 2n = 2(6) = 12$',
      ],
      E_penyelesaian: [
        'Sisi tegak prisma berbentuk persegi panjang (bukan segitiga seperti limas), berjumlah 6 buah.',
        'Ditambah 1 alas dan 1 tutup segi enam yang sejajar dan kongruen, total sisi $= 8$.',
        'Semua rusuk tegaknya sejajar dan memiliki panjang sama dengan tinggi prisma $t$, meski tidak harus sama dengan panjang rusuk alas $s$.',
      ],
      F_hasilAkhir: 'Memiliki 8 sisi total dengan 6 sisi tegak berbentuk persegi panjang serta semua rusuk tegak sejajar dan sama panjang.',
      G_highlight: {
        rumusUtama: '$\\text{Sisi} = n + 2,\\quad \\text{Rusuk} = 3n,\\quad \\text{Titik sudut} = 2n$',
        keteranganSimbol: ['$n$ = banyaknya sisi pada bidang alas prisma'],
        kondisiPenggunaan: 'Berlaku untuk seluruh jenis prisma segi-$n$.',
        kesalahanUmum: 'Menyamakan sisi tegak prisma (persegi panjang) dengan sisi tegak limas (segitiga).',
      },
    },
  },
  {
    id: 11,
    group: 'A',
    subtopic: 'Banyak Sisi, Rusuk, dan Titik Sudut Prisma',
    hotsType: 'Penalaran Aljabar Geometri',
    contextIntro:
      'Dalam lomba cepat tepat matematika, panitia menyebutkan petunjuk: "Aku adalah sebuah prisma tegak yang memiliki tepat 27 buah rusuk."',
    questionText:
      'Berdasarkan petunjuk tersebut, berapakah banyak sisi dan banyak titik sudut yang dimiliki prisma itu?',
    stimulus: {
      type: 'table',
      title: 'Pola Unsur Prisma Segi-n',
      headers: ['Jenis Prisma', 'Banyak Sisi', 'Banyak Rusuk', 'Banyak Titik Sudut'],
      rows: [
        ['Prisma Segitiga ($n=3$)', '5', '9', '6'],
        ['Prisma Segiempat ($n=4$)', '6', '12', '8'],
        ['Prisma Segilima ($n=5$)', '7', '15', '10'],
        ['Prisma Misterius ($n=?$)', '?', '27', '?'],
      ],
    },
    options: [
      '9 sisi dan 18 titik sudut',
      '10 sisi dan 16 titik sudut',
      '11 sisi dan 18 titik sudut',
      '11 sisi dan 20 titik sudut',
    ],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Pada prisma segi-$n$, setiap titik sudut alas terhubung ke titik sudut tutup oleh satu rusuk tegak, sehingga banyak rusuk prisma selalu kelipatan 3 dari $n$.',
      B_diketahui: ['Banyak rusuk prisma $= 27$'],
      C_ditanyakan: 'Banyak sisi dan banyak titik sudut prisma tersebut.',
      D_rumus: ['$R = 3n$', '$S = n + 2$', '$T = 2n$'],
      E_penyelesaian: [
        'Tentukan jenis segi alas dari jumlah rusuk: $3n = 27 \\Rightarrow n = 27 : 3 = 9$ (prisma segi sembilan).',
        'Hitung banyak sisi: $S = n + 2 = 9 + 2 = 11$ sisi.',
        'Hitung banyak titik sudut: $T = 2n = 2 \\times 9 = 18$ titik sudut.',
      ],
      F_hasilAkhir: 'Prisma tersebut memiliki 11 sisi dan 18 titik sudut.',
      G_highlight: {
        rumusUtama: '$n = R \\div 3 \\implies S = n + 2,\\ T = 2n$',
        keteranganSimbol: ['$n$ = banyak sisi alas', '$R$ = rusuk', '$S$ = sisi', '$T$ = titik sudut'],
        kondisiPenggunaan: 'Gunakan langkah mundur mencari $n$ terlebih dahulu jika diketahui rusuk atau titik sudut.',
        kesalahanUmum: 'Mengira $n = 27$ atau menggunakan rumus sisi limas ($n + 1$).',
      },
    },
  },
  {
    id: 12,
    group: 'A',
    subtopic: 'Volume Prisma Segitiga',
    hotsType: 'Pemecahan Masalah Bertingkat',
    contextIntro:
      'Sebuah wadah percobaan berbentuk prisma tegak segitiga siku-siku memiliki ukuran sisi siku-siku alas $9\\text{ cm}$ dan $12\\text{ cm}$, sisi miring alas $15\\text{ cm}$, serta tinggi prisma $20\\text{ cm}$.',
    questionText:
      'Jika wadah tersebut akan diisi pasir halus tepat hingga $75\\%$ dari kapasitas penuhnya, berapakah volume pasir yang dibutuhkan?',
    stimulus: {
      type: 'geometry',
      title: 'Prisma Segitiga Siku-siku',
      variant: {
        shape: 'triangle-prism',
        baseA: '9 cm',
        baseB: '12 cm',
        baseHyp: '15 cm',
        heightLabel: '20 cm',
        rightAngleBase: true,
        shadedBase: true,
        caption: 'Alas berbentuk segitiga siku-siku dengan tinggi prisma 20 cm',
      },
    },
    options: ['$540\\text{ cm}^3$', '$810\\text{ cm}^3$', '$1.080\\text{ cm}^3$', '$1.350\\text{ cm}^3$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Volume prisma adalah luas alas dikalikan tinggi prisma. Pada segitiga siku-siku, luas alas dihitung dari kedua sisi siku-siku (bukan sisi miringnya).',
      B_diketahui: [
        'Sisi siku-siku alas $= 9\\text{ cm}$ dan $12\\text{ cm}$ (sisi miring $15\\text{ cm}$)',
        'Tinggi prisma $t = 20\\text{ cm}$',
        'Wadah diisi $75\\%$ penuh',
      ],
      C_ditanyakan: 'Volume pasir yang dibutuhkan ($75\\% \\times V_{\\text{prisma}}$).',
      D_rumus: [
        '$L_{\\text{alas}} = \\frac{1}{2} \\times a \\times b$',
        '$V_{\\text{prisma}} = L_{\\text{alas}} \\times t$',
      ],
      E_penyelesaian: [
        'Hitung luas alas segitiga siku-siku: $L_{\\text{alas}} = \\frac{1}{2} \\times 9 \\times 12 = 54\\text{ cm}^2$.',
        'Hitung volume penuh prisma: $V = 54 \\times 20 = 1.080\\text{ cm}^3$.',
        'Hitung $75\\%$ volume: $V_{\\text{pasir}} = \\frac{3}{4} \\times 1.080 = 810\\text{ cm}^3$.',
      ],
      F_hasilAkhir: 'Volume pasir yang dibutuhkan adalah $810\\text{ cm}^3$.',
      G_highlight: {
        rumusUtama: '$V_{\\text{prisma segitiga}} = \\left(\\frac{1}{2} \\times a \\times b\\right) \\times t_{\\text{prisma}}$',
        keteranganSimbol: ['$a, b$ = sisi siku-siku alas', '$t_{\\text{prisma}}$ = tinggi prisma'],
        kondisiPenggunaan: 'Selalu pilih dua sisi saling tegak lurus sebagai alas dan tinggi segitiga.',
        kesalahanUmum: 'Menggunakan sisi miring ($15\\text{ cm}$) dalam perhitungan luas alas.',
      },
    },
  },
  {
    id: 13,
    group: 'A',
    subtopic: 'Unsur-unsur Limas',
    hotsType: 'Analisis Kesalahan Siswa',
    contextIntro:
      'Guru Matematika meminta empat siswa menuliskan unsur-unsur limas persegi beraturan $T.ABCD$ berdasarkan diagram, di mana $P$ adalah pusat alas dan $Q$ adalah titik tengah rusuk $BC$.',
    questionText:
      'Berdasarkan tabel jawaban keempat siswa di bawah ini, siapakah siswa yang menuliskan seluruh unsur limas $T.ABCD$ dengan benar?',
    stimulus: {
      type: 'table',
      title: 'Tabel Identifikasi Unsur Limas T.ABCD',
      headers: ['Siswa', 'Banyak Sisi', 'Rusuk Tegak', 'Tinggi Limas', 'Tinggi Bidang Tegak'],
      rows: [
        ['Andi', '5', 'TA, TB, TC, TD', 'TQ', 'TP'],
        ['Bella', '4', 'AB, BC, CD, DA', 'TP', 'TQ'],
        ['Candra', '5', 'TA, TB, TC, TD', 'TP', 'TQ'],
        ['Dina', '6', 'TA, TB, TC, TD', 'TP', 'TB'],
      ],
      footnote: 'T adalah titik puncak, P titik tengah alas ABCD, dan Q titik tengah rusuk BC.',
    },
    options: ['Andi', 'Bella', 'Candra', 'Dina'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Pada limas persegi $T.ABCD$, titik puncak $T$ dihubungkan ke keempat titik sudut alas membentuk 4 rusuk tegak ($TA, TB, TC, TD$). Garis $TP$ yang tegak lurus alas adalah tinggi limas, sedangkan $TQ$ yang tegak lurus rusuk alas $BC$ adalah tinggi segitiga bidang tegak.',
      B_diketahui: ['Limas segiempat beraturan $T.ABCD$', '$P$ pusat alas', '$Q$ titik tengah $BC$'],
      C_ditanyakan: 'Siswa yang seluruh identifikasi unsurnya benar.',
      D_rumus: ['Banyak sisi limas segi-$n$ $= n + 1 = 4 + 1 = 5$'],
      E_penyelesaian: [
        'Andi keliru menukar tinggi limas ($TP$) dan tinggi bidang tegak ($TQ$).',
        'Bella keliru menyebut banyak sisi (4, seharusnya 5) dan menyebut rusuk alas sebagai rusuk tegak.',
        'Candra benar seluruhnya: 5 sisi (1 alas + 4 tegak), rusuk tegak $TA, TB, TC, TD$, tinggi limas $TP$, dan tinggi bidang tegak $TQ$.',
        'Dina keliru menyebut banyak sisi (6) dan tinggi bidang tegak ($TB$ adalah rusuk tegak).',
      ],
      F_hasilAkhir: 'Siswa yang jawabannya benar seluruhnya adalah Candra.',
      G_highlight: {
        rumusUtama: '$TP = \\text{tinggi limas},\\quad TQ = \\text{tinggi sisi tegak},\\quad TB = \\text{rusuk tegak}$',
        keteranganSimbol: ['$T$ = puncak', '$P$ = pusat alas', '$Q$ = titik tengah sisi alas'],
        kondisiPenggunaan: 'Membedakan secara tegas tiga garis penting pada limas sebelum menghitung luas atau volume.',
        kesalahanUmum: 'Menyamakan tinggi limas ($TP$) dengan tinggi segitiga bidang tegak ($TQ$).',
      },
    },
  },
  {
    id: 14,
    group: 'A',
    subtopic: 'Tinggi Limas, Tinggi Segitiga Bidang Tegak, dan Rusuk Limas',
    hotsType: 'Penalaran Geometris Terbalik',
    contextIntro:
      'Sebuah kap lampu hias berbentuk limas persegi beraturan $T.ABCD$ memiliki keliling alas $64\\text{ cm}$. Tinggi segitiga bidang tegaknya adalah $TQ = 17\\text{ cm}$.',
    questionText:
      'Perhatikan gambar limas $T.ABCD$. Berapakah tinggi limas tersebut ($TP$)?',
    stimulus: {
      type: 'geometry',
      title: 'Limas Persegi Beraturan T.ABCD',
      variant: {
        shape: 'square-pyramid',
        baseSideLabel: 'Keliling = 64 cm',
        heightTPLabel: 'TP = ?',
        pqLabel: 'PQ',
        slantHeightTQLabel: 'TQ = 17 cm',
        showInnerTriangleTPQ: true,
        caption: 'P pusat alas ABCD, Q titik tengah BC',
      },
    },
    options: ['$12\\text{ cm}$', '$14\\text{ cm}$', '$15\\text{ cm}$', '$16\\text{ cm}$'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Pada limas persegi beraturan, jarak dari pusat alas $P$ ke titik tengah sisi alas $Q$ adalah setengah dari panjang sisi persegi ($PQ = \\frac{1}{2} s$). Segitiga $TPQ$ selalu siku-siku di $P$.',
      B_diketahui: [
        'Keliling alas persegi $= 64\\text{ cm}$',
        'Tinggi segitiga bidang tegak $TQ = 17\\text{ cm}$',
      ],
      C_ditanyakan: 'Tinggi limas $TP$.',
      D_rumus: ['$s = K \\div 4$', '$PQ = \\frac{1}{2} s$', '$TP = \\sqrt{TQ^2 - PQ^2}$'],
      E_penyelesaian: [
        'Hitung panjang sisi alas: $s = 64 : 4 = 16\\text{ cm}$.',
        'Tentukan panjang $PQ = \\frac{1}{2} \\times 16 = 8\\text{ cm}$.',
        'Gunakan Teorema Pythagoras pada $\\triangle TPQ$ siku-siku di $P$: $TP = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\text{ cm}$.',
      ],
      F_hasilAkhir: 'Tinggi limas ($TP$) adalah $15\\text{ cm}$.',
      G_highlight: {
        rumusUtama: '$TP = \\sqrt{TQ^2 - \\left(\\frac{s}{2}\\right)^2}$',
        keteranganSimbol: ['$s$ = sisi alas persegi', '$TQ$ = tinggi segitiga bidang tegak', '$TP$ = tinggi limas'],
        kondisiPenggunaan: 'Hanya berlaku jika alas beraturan dan $P$ berada tepat di pusat alas.',
        kesalahanUmum: 'Menggunakan sisi utuh $s = 16\\text{ cm}$ sebagai panjang $PQ$, bukan setengahnya ($8\\text{ cm}$).',
      },
    },
  },
  {
    id: 15,
    group: 'A',
    subtopic: 'Hubungan Panjang TP, PQ, dan TQ dengan Teorema Pythagoras',
    hotsType: 'Analisis Hubungan Pythagoras',
    contextIntro:
      'Sebuah piramida miniatur berbentuk limas persegi $T.ABCD$ memiliki luas alas $100\\text{ cm}^2$ dan tinggi limas $TP = 12\\text{ cm}$. Titik $P$ adalah pusat alas dan $Q$ adalah titik tengah rusuk $BC$.',
    questionText:
      'Manakah hubungan Teorema Pythagoras yang benar pada segitiga $TPQ$ serta nilai panjang $TQ$ yang tepat?',
    stimulus: {
      type: 'geometry',
      title: 'Segitiga Siku-Siku TPQ dalam Limas',
      variant: {
        shape: 'square-pyramid',
        baseSideLabel: 'Luas alas = 100 cm²',
        heightTPLabel: 'TP = 12 cm',
        pqLabel: 'PQ',
        slantHeightTQLabel: 'TQ = ?',
        showInnerTriangleTPQ: true,
        caption: 'Segitiga TPQ siku-siku di P',
      },
    },
    options: [
      '$TP^2 = TQ^2 + PQ^2$ dengan $TQ = 10\\text{ cm}$',
      '$TQ^2 = TP^2 + PQ^2$ dengan $TQ = 13\\text{ cm}$',
      '$PQ^2 = TQ^2 + TP^2$ dengan $TQ = 15\\text{ cm}$',
      '$TQ^2 = TP^2 + PQ^2$ dengan $TQ = 16\\text{ cm}$',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Karena $TP$ tegak lurus bidang alas $ABCD$, maka $TP \\perp PQ$, sehingga sudut siku-siku berada di $P$ dan sisi miring (hipotenusa) segitiga $TPQ$ adalah $TQ$.',
      B_diketahui: ['Luas alas persegi $= 100\\text{ cm}^2$', 'Tinggi limas $TP = 12\\text{ cm}$'],
      C_ditanyakan: 'Persamaan Pythagoras pada $\\triangle TPQ$ dan nilai $TQ$.',
      D_rumus: ['$TQ^2 = TP^2 + PQ^2$', '$s = \\sqrt{L_{\\text{alas}}}$', '$PQ = \\frac{1}{2} s$'],
      E_penyelesaian: [
        'Sisi alas persegi $s = \\sqrt{100} = 10\\text{ cm}$.',
        'Panjang $PQ = \\frac{1}{2} \\times 10 = 5\\text{ cm}$.',
        'Karena siku-siku di $P$, sisi miringnya adalah $TQ$, maka berlaku $TQ^2 = TP^2 + PQ^2$.',
        'Substitusi nilai: $TQ = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13\\text{ cm}$.',
      ],
      F_hasilAkhir: '$TQ^2 = TP^2 + PQ^2$ dengan panjang $TQ = 13\\text{ cm}$.',
      G_highlight: {
        rumusUtama: '$TQ^2 = TP^2 + PQ^2$',
        keteranganSimbol: ['$TQ$ = sisi miring (tinggi segitiga tegak)', '$TP$ = tinggi limas', '$PQ = \\frac{1}{2}s$'],
        kondisiPenggunaan: 'Identifikasi selalu sudut $90^\\circ$ di titik $P$ untuk menentukan sisi miring.',
        kesalahanUmum: 'Menulis $TP^2 = TQ^2 + PQ^2$ karena mengira tinggi limas adalah sisi terpanjang.',
      },
    },
  },
  {
    id: 16,
    group: 'A',
    subtopic: 'Luas Permukaan Limas',
    hotsType: 'Pemecahan Masalah HOTS',
    contextIntro:
      'Sebuah kotak cendera mata tertutup berbentuk limas persegi beraturan $T.ABCD$ memiliki panjang sisi alas $10\\text{ cm}$ dan tinggi limas $TP = 12\\text{ cm}$.',
    questionText:
      'Jika seluruh permukaan luar kotak (alas dan 4 sisi segitiganya) akan dilapisi kertas beludru, berapakah luas kertas beludru minimal yang dibutuhkan?',
    stimulus: {
      type: 'geometry',
      title: 'Limas Persegi Tertutup',
      variant: {
        shape: 'square-pyramid',
        baseSideLabel: '10 cm',
        heightTPLabel: 'TP = 12 cm',
        pqLabel: 'PQ',
        slantHeightTQLabel: 'TQ',
        showInnerTriangleTPQ: true,
        shadedFace: true,
        caption: 'Hitung luas alas ditambah 4 luas segitiga sisi tegak',
      },
    },
    options: ['$260\\text{ cm}^2$', '$340\\text{ cm}^2$', '$360\\text{ cm}^2$', '$400\\text{ cm}^2$'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Luas permukaan limas adalah jumlah luas alas dan luas seluruh segitiga bidang tegaknya. Tinggi setiap segitiga bidang tegak adalah $TQ$ (bukan tinggi limas $TP$).',
      B_diketahui: ['Sisi alas persegi $s = 10\\text{ cm}$', 'Tinggi limas $TP = 12\\text{ cm}$'],
      C_ditanyakan: 'Luas permukaan limas $T.ABCD$.',
      D_rumus: [
        '$TQ = \\sqrt{TP^2 + \\left(\\frac{s}{2}\\right)^2}$',
        '$L_{\\text{permukaan}} = L_{\\text{alas}} + 4 \\times L_{\\triangle \\text{tegak}}$',
      ],
      E_penyelesaian: [
        'Hitung $PQ = \\frac{1}{2} \\times 10 = 5\\text{ cm}$.',
        'Cari tinggi segitiga bidang tegak: $TQ = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = 13\\text{ cm}$.',
        'Luas alas persegi $= 10 \\times 10 = 100\\text{ cm}^2$.',
        'Luas 4 segitiga tegak $= 4 \\times \\left(\\frac{1}{2} \\times 10 \\times 13\\right) = 4 \\times 65 = 260\\text{ cm}^2$.',
        'Total luas permukaan $= 100 + 260 = 360\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Luas kertas beludru minimal adalah $360\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$L_{\\text{limas persegi}} = s^2 + 4\\left(\\frac{1}{2} \\times s \\times TQ\\right)$',
        keteranganSimbol: ['$s$ = sisi alas', '$TQ$ = tinggi segitiga bidang tegak'],
        kondisiPenggunaan: 'Berlaku untuk limas beraturan dengan alas persegi.',
        kesalahanUmum: 'Memasukkan tinggi limas $12\\text{ cm}$ sebagai tinggi segitiga tegak ($100 + 240 = 340\\text{ cm}^2$).',
      },
    },
  },
  {
    id: 17,
    group: 'A',
    subtopic: 'Volume Limas',
    hotsType: 'Penalaran Multi-Langkah',
    contextIntro:
      'Sebuah monumen mini berbentuk limas persegi beraturan $T.ABCD$ dibuat dari beton padat. Panjang sisi alasnya $18\\text{ cm}$ dan tinggi segitiga bidang tegaknya adalah $TQ = 15\\text{ cm}$.',
    questionText:
      'Berapakah volume beton yang digunakan untuk membuat monumen mini tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Monumen Mini Limas Persegi',
      variant: {
        shape: 'square-pyramid',
        baseSideLabel: '18 cm',
        heightTPLabel: 'TP = ?',
        pqLabel: 'PQ',
        slantHeightTQLabel: 'TQ = 15 cm',
        showInnerTriangleTPQ: true,
        caption: 'Cari tinggi limas TP terlebih dahulu sebelum menghitung volume',
      },
    },
    options: ['$972\\text{ cm}^3$', '$1.296\\text{ cm}^3$', '$1.620\\text{ cm}^3$', '$3.888\\text{ cm}^3$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Volume limas memerlukan tinggi tegak limas ($TP$), bukan tinggi sisi miring ($TQ$). Kita gunakan Teorema Pythagoras untuk mencari $TP$ terlebih dahulu.',
      B_diketahui: ['Sisi alas persegi $s = 18\\text{ cm}$', 'Tinggi bidang tegak $TQ = 15\\text{ cm}$'],
      C_ditanyakan: 'Volume limas ($V$).',
      D_rumus: [
        '$TP = \\sqrt{TQ^2 - PQ^2}$',
        '$V = \\frac{1}{3} \\times L_{\\text{alas}} \\times TP$',
      ],
      E_penyelesaian: [
        'Hitung $PQ = \\frac{1}{2} \\times 18 = 9\\text{ cm}$.',
        'Cari tinggi limas: $TP = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\text{ cm}$.',
        'Hitung luas alas $= 18 \\times 18 = 324\\text{ cm}^2$.',
        'Hitung volume limas: $V = \\frac{1}{3} \\times 324 \\times 12 = 324 \\times 4 = 1.296\\text{ cm}^3$.',
      ],
      F_hasilAkhir: 'Volume beton yang digunakan adalah $1.296\\text{ cm}^3$.',
      G_highlight: {
        rumusUtama: '$V_{\\text{limas}} = \\frac{1}{3} \\times L_{\\text{alas}} \\times t_{\\text{limas}}$',
        keteranganSimbol: ['$L_{\\text{alas}}$ = luas bidang alas', '$t_{\\text{limas}} = TP$'],
        kondisiPenggunaan: 'Pastikan selalu memakai tinggi tegak $TP$ dan faktor pengali $\\frac{1}{3}$.',
        kesalahanUmum: 'Langsung memakai $15\\text{ cm}$ ($1.620\\text{ cm}^3$) atau lupa faktor $\\frac{1}{3}$ ($3.888\\text{ cm}^3$).',
      },
    },
  },
  {
    id: 18,
    group: 'A',
    subtopic: 'Penerapan Bangun Ruang dalam Kehidupan Sehari-hari',
    hotsType: 'Pemodelan Bangun Gabungan',
    contextIntro:
      'Panitia pentas seni SMP Negeri 37 Batam membuat pilar hiasan gabungan: bagian bawah berupa balok berukuran $20\\text{ cm} \\times 20\\text{ cm} \\times 30\\text{ cm}$, dan bagian atasnya berupa limas persegi yang berimpit tepat pada tutup balok dengan tinggi limas $24\\text{ cm}$.',
    questionText:
      'Jika pilar hiasan tersebut dicor menggunakan gips padat, berapakah volume total gips yang diperlukan untuk 1 pilar?',
    stimulus: {
      type: 'case-card',
      title: 'Rancangan Pilar Gabungan Balok & Limas',
      cards: [
        {
          heading: 'Bagian Bawah (Balok)',
          rows: [
            { label: 'Alas', value: '20 cm × 20 cm' },
            { label: 'Tinggi balok', value: '30 cm' },
          ],
        },
        {
          heading: 'Bagian Atas (Limas Persegi)',
          rows: [
            { label: 'Alas berimpit', value: '20 cm × 20 cm' },
            { label: 'Tinggi limas', value: '24 cm' },
          ],
        },
      ],
    },
    options: ['$14.400\\text{ cm}^3$', '$15.200\\text{ cm}^3$', '$16.800\\text{ cm}^3$', '$21.600\\text{ cm}^3$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Volume bangun ruang gabungan merupakan penjumlahan volume masing-masing bagian penyusunnya (volume balok ditambah volume limas persegi).',
      B_diketahui: [
        'Ukuran balok: $p = 20\\text{ cm}$, $l = 20\\text{ cm}$, $t_{\\text{balok}} = 30\\text{ cm}$',
        'Ukuran limas: alas $20\\text{ cm} \\times 20\\text{ cm}$, $t_{\\text{limas}} = 24\\text{ cm}$',
      ],
      C_ditanyakan: 'Volume total pilar gabungan.',
      D_rumus: [
        '$V_{\\text{balok}} = p \\times l \\times t_{\\text{balok}}$',
        '$V_{\\text{limas}} = \\frac{1}{3} \\times L_{\\text{alas}} \\times t_{\\text{limas}}$',
        '$V_{\\text{total}} = V_{\\text{balok}} + V_{\\text{limas}}$',
      ],
      E_penyelesaian: [
        'Hitung volume balok: $V_{\\text{balok}} = 20 \\times 20 \\times 30 = 12.000\\text{ cm}^3$.',
        'Hitung volume limas: $V_{\\text{limas}} = \\frac{1}{3} \\times (20 \\times 20) \\times 24 = 400 \\times 8 = 3.200\\text{ cm}^3$.',
        'Jumlahkan kedua volume: $V_{\\text{total}} = 12.000 + 3.200 = 15.200\\text{ cm}^3$.',
      ],
      F_hasilAkhir: 'Volume total gips untuk 1 pilar adalah $15.200\\text{ cm}^3$.',
      G_highlight: {
        rumusUtama: '$V_{\\text{total}} = (p \\times l \\times t_b) + \\frac{1}{3}(p \\times l \\times t_l)$',
        keteranganSimbol: ['$t_b$ = tinggi balok', '$t_l$ = tinggi limas'],
        kondisiPenggunaan: 'Berlaku saat menghitung volume benda padat gabungan (berbeda dengan luas permukaan yang tidak menghitung bidang berimpit).',
        kesalahanUmum: 'Lupa mengalikan $\\frac{1}{3}$ pada volume limas sehingga mendapat $12.000 + 9.600 = 21.600\\text{ cm}^3$.',
      },
    },
  },
];
