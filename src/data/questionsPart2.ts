import type { Question } from '../types/quiz';

export const QUESTIONS_PART_2: Question[] = [
  {
    id: 19,
    group: 'B',
    subtopic: 'Unsur-unsur Tabung',
    hotsType: 'Analisis Konsep Geometri',
    contextIntro:
      'Pada kegiatan eksplorasi bangun ruang sisi lengkung, siswa mengamati sebuah kaleng biskuit berbentuk tabung seperti pada diagram.',
    questionText:
      'Dari empat pernyataan berikut mengenai unsur-unsur tabung, manakah pernyataan yang PALING TEPAT?',
    stimulus: {
      type: 'geometry',
      title: 'Unsur-Unsur Tabung',
      variant: {
        shape: 'cylinder',
        radiusLabel: 'r',
        heightLabel: 't',
        caption: 'Alas dan tutup berbentuk lingkaran kongruen dihubungkan oleh selimut lengkung',
      },
    },
    options: [
      'Tabung memiliki 3 sisi (2 lingkaran kongruen dan 1 selimut lengkung), 2 rusuk lengkung, dan 0 titik sudut.',
      'Tabung memiliki 3 sisi, 3 rusuk lengkung, dan 2 titik sudut pada pusat alas dan tutup.',
      'Selimut tabung berbentuk juring lingkaran apabila dibentangkan menjadi jaring-jaring.',
      'Tabung memiliki 2 rusuk lurus vertikal yang menjadi tinggi tabung dan 2 rusuk lengkung.',
    ],
    correctIndex: 0,
    explanation: {
      A_konsepDasar:
        'Tabung adalah bangun ruang sisi lengkung yang dibatasi oleh dua bidang sejajar berbentuk lingkaran yang kongruen (alas dan tutup) serta satu bidang lengkung (selimut tabung).',
      B_diketahui: ['Bangun ruang sisi lengkung berupa tabung'],
      C_ditanyakan: 'Pernyataan yang benar mengenai unsur-unsur tabung.',
      D_rumus: [
        'Banyak sisi tabung $= 3$ (alas, tutup, selimut)',
        'Banyak rusuk tabung $= 2$ rusuk lengkung',
        'Banyak titik sudut tabung $= 0$',
      ],
      E_penyelesaian: [
        'Tabung memiliki 2 sisi datar berbentuk lingkaran yang kongruen dan 1 sisi lengkung (selimut), total 3 sisi.',
        'Pertemuan sisi alas dengan selimut dan sisi tutup dengan selimut membentuk 2 rusuk lengkung.',
        'Karena tidak ada pertemuan tiga atau lebih rusuk, tabung tidak memiliki titik sudut ($0$ titik sudut).',
        'Jika selimut tabung direbahkan, bentuknya adalah persegi panjang, bukan juring lingkaran (juring adalah selimut kerucut).',
      ],
      F_hasilAkhir: 'Tabung memiliki 3 sisi (2 lingkaran kongruen dan 1 selimut lengkung), 2 rusuk lengkung, dan 0 titik sudut.',
      G_highlight: {
        rumusUtama: '$3\\text{ sisi},\\quad 2\\text{ rusuk lengkung},\\quad 0\\text{ titik sudut}$',
        keteranganSimbol: ['$r$ = jari-jari lingkaran alas/tutup', '$t$ = tinggi tabung'],
        kondisiPenggunaan: 'Membedakan unsur tabung dengan kerucut dan prisma.',
        kesalahanUmum: 'Mengira garis pelukis/tinggi pada gambar tabung adalah rusuk lurus.',
      },
    },
  },
  {
    id: 20,
    group: 'B',
    subtopic: 'Jari-jari dan Diameter Tabung',
    hotsType: 'Penalaran Terbalik',
    contextIntro:
      'Sebuah drum penyimpanan air berbentuk tabung memiliki tutup atas berbentuk lingkaran dengan luas alas $1.386\\text{ cm}^2$. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Jika petugas hendak memesan tutup drum pengganti berdasarkan ukuran garis tengahnya, berapakah diameter drum tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Drum Tabung dengan Luas Alas 1.386 cm²',
      variant: {
        shape: 'cylinder',
        diameterLabel: 'd = ?',
        heightLabel: 't',
        caption: 'Luas alas lingkaran = 1.386 cm²',
      },
    },
    options: ['$21\\text{ cm}$', '$28\\text{ cm}$', '$42\\text{ cm}$', '$63\\text{ cm}$'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Alas tabung berbentuk lingkaran dengan luas $L = \\pi r^2$. Setelah jari-jari $r$ ditemukan, diameter diperoleh dari hubungan $d = 2r$.',
      B_diketahui: ['Luas alas tabung $= 1.386\\text{ cm}^2$', '$\\pi = \\frac{22}{7}$'],
      C_ditanyakan: 'Diameter alas tabung ($d$).',
      D_rumus: ['$L_{\\text{alas}} = \\pi r^2$', '$d = 2r$'],
      E_penyelesaian: [
        'Substitusi luas alas ke rumus lingkaran: $1.386 = \\frac{22}{7} \\times r^2$.',
        '$r^2 = 1.386 \\times \\frac{7}{22} = 63 \\times 7 = 441$.',
        '$r = \\sqrt{441} = 21\\text{ cm}$.',
        'Diameter drum: $d = 2 \\times 21 = 42\\text{ cm}$.',
      ],
      F_hasilAkhir: 'Diameter drum tersebut adalah $42\\text{ cm}$.',
      G_highlight: {
        rumusUtama: '$r = \\sqrt{\\frac{L}{\\pi}},\\quad d = 2r$',
        keteranganSimbol: ['$L$ = luas alas', '$r$ = jari-jari', '$d$ = diameter'],
        kondisiPenggunaan: 'Gunakan $\\pi = \\frac{22}{7}$ saat luas merupakan kelipatan 11 atau 22.',
        kesalahanUmum: 'Berhenti pada $r = 21\\text{ cm}$ padahal soal menanyakan diameter ($d$).',
      },
    },
  },
  {
    id: 21,
    group: 'B',
    subtopic: 'Tinggi Tabung',
    hotsType: 'Analisis Kapasitas & Selisih Ukuran',
    contextIntro:
      'Sebuah tangki air berbentuk tabung berjari-jari $7\\text{ dm}$ memiliki kapasitas penuh $2.310\\text{ liter}$ ($2.310\\text{ dm}^3$). Sekolah berencana memodifikasi tangki agar kapasitasnya meningkat menjadi $3.080\\text{ liter}$ tanpa mengubah jari-jarinya. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Berapakah pertambahan tinggi tangki yang diperlukan agar kapasitas baru tersebut tercapai?',
    stimulus: {
      type: 'case-card',
      title: 'Rencana Peningkatan Kapasitas Tangki',
      cards: [
        {
          heading: 'Tangki Awal',
          rows: [
            { label: 'Jari-jari ($r$)', value: '7 dm' },
            { label: 'Volume awal', value: '2.310 liter' },
          ],
        },
        {
          heading: 'Target Modifikasi',
          rows: [
            { label: 'Jari-jari ($r$)', value: '7 dm (tetap)' },
            { label: 'Volume baru', value: '3.080 liter' },
          ],
        },
      ],
    },
    options: ['$5\\text{ dm}$', '$10\\text{ dm}$', '$15\\text{ dm}$', '$20\\text{ dm}$'],
    correctIndex: 0,
    explanation: {
      A_konsepDasar:
        'Karena luas alas tabung tetap, selisih volume berbanding lurus dengan pertambahan tinggi tangki: $\\Delta V = L_{\\text{alas}} \\times \\Delta t$.',
      B_diketahui: [
        '$r = 7\\text{ dm}$',
        '$V_{\\text{awal}} = 2.310\\text{ dm}^3$',
        '$V_{\\text{baru}} = 3.080\\text{ dm}^3$',
        '$\\pi = \\frac{22}{7}$',
      ],
      C_ditanyakan: 'Pertambahan tinggi tangki ($\\Delta t$).',
      D_rumus: ['$L_{\\text{alas}} = \\pi r^2$', '$V = L_{\\text{alas}} \\times t$', '$\\Delta t = \\frac{V_{\\text{baru}} - V_{\\text{awal}}}{L_{\\text{alas}}}$'],
      E_penyelesaian: [
        'Hitung luas alas tangki: $L_{\\text{alas}} = \\frac{22}{7} \\times 7^2 = 154\\text{ dm}^2$.',
        'Tinggi awal: $t_{\\text{awal}} = 2.310 : 154 = 15\\text{ dm}$.',
        'Tinggi baru: $t_{\\text{baru}} = 3.080 : 154 = 20\\text{ dm}$.',
        'Pertambahan tinggi: $\\Delta t = 20 - 15 = 5\\text{ dm}$.',
      ],
      F_hasilAkhir: 'Pertambahan tinggi tangki yang diperlukan adalah $5\\text{ dm}$.',
      G_highlight: {
        rumusUtama: '$\\Delta t = \\frac{\\Delta V}{\\pi r^2}$',
        keteranganSimbol: ['$\\Delta t$ = perubahan tinggi', '$\\Delta V$ = perubahan volume'],
        kondisiPenggunaan: 'Berlaku apabila ukuran jari-jari alas tabung tidak berubah.',
        kesalahanUmum: 'Menjawab $20\\text{ dm}$ (tinggi akhir) padahal yang ditanyakan adalah pertambahan tinggi.',
      },
    },
  },
  {
    id: 22,
    group: 'B',
    subtopic: 'Luas Permukaan Tabung',
    hotsType: 'Aplikasi Rumus Presisi',
    contextIntro:
      'Sebuah wadah penyimpan teh berbentuk tabung logam tertutup penuh memiliki jari-jari alas $10\\text{ cm}$ dan tinggi $15\\text{ cm}$. (Gunakan $\\pi = 3{,}14$)',
    questionText:
      'Berapakah luas seluruh permukaan luar wadah tabung logam tertutup tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Wadah Tabung Tertutup',
      variant: {
        shape: 'cylinder',
        radiusLabel: '10 cm',
        heightLabel: '15 cm',
        caption: 'Tabung tertutup penuh (alas, tutup, dan selimut)',
      },
    },
    options: ['$942\\text{ cm}^2$', '$1.256\\text{ cm}^2$', '$1.570\\text{ cm}^2$', '$4.710\\text{ cm}^2$'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Luas permukaan tabung tertutup terdiri atas luas alas lingkaran, luas tutup lingkaran, dan luas selimut tabung: $L = 2\\pi r^2 + 2\\pi r t = 2\\pi r(r + t)$.',
      B_diketahui: ['$r = 10\\text{ cm}$', '$t = 15\\text{ cm}$', '$\\pi = 3{,}14$'],
      C_ditanyakan: 'Luas permukaan tabung tertutup ($L$).',
      D_rumus: ['$L = 2\\pi r(r + t)$'],
      E_penyelesaian: [
        'Substitusi ke rumus: $L = 2 \\times 3{,}14 \\times 10 \\times (10 + 15)$.',
        '$L = 62{,}8 \\times 25$.',
        '$L = 1.570\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Luas permukaan wadah tabung tertutup adalah $1.570\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$L_{\\text{tabung tertutup}} = 2\\pi r(r + t)$',
        keteranganSimbol: ['$r$ = jari-jari', '$t$ = tinggi tabung'],
        kondisiPenggunaan: 'Gunakan $2\\pi r^2 + 2\\pi rt$ untuk tertutup, atau $\\pi r^2 + 2\\pi rt$ jika tanpa tutup.',
        kesalahanUmum: 'Hanya menghitung selimut ($942\\text{ cm}^2$) atau menghitung tabung tanpa tutup ($1.256\\text{ cm}^2$).',
      },
    },
  },
  {
    id: 23,
    group: 'B',
    subtopic: 'Luas Selimut Tabung',
    hotsType: 'Pemecahan Masalah Kontekstual',
    contextIntro:
      'Sebuah pipa paralon berongga (kedua ujungnya terbuka/berlubang) berdiameter $14\\text{ cm}$ dan panjang $50\\text{ cm}$ akan dicat seluruh bagian luarnya. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Karena kedua ujung pipa berlubang, bagian yang dicat hanyalah selimut luarnya. Berapa $\\text{cm}^2$ luas permukaan pipa yang dicat?',
    stimulus: {
      type: 'geometry',
      title: 'Pipa Paralon Berlubang',
      variant: {
        shape: 'cylinder',
        diameterLabel: '14 cm',
        heightLabel: '50 cm',
        openTop: true,
        caption: 'Kedua ujung terbuka — hanya bagian selimut luar yang dicat',
      },
    },
    options: ['$1.100\\text{ cm}^2$', '$2.200\\text{ cm}^2$', '$2.508\\text{ cm}^2$', '$4.400\\text{ cm}^2$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Pipa berongga hanya memiliki bagian selimut tabung. Jika dibentangkan, selimut tabung membentuk persegi panjang dengan panjang sama dengan keliling lingkaran ($\\pi d$) dan lebar sama dengan tinggi/panjang pipa ($t$).',
      B_diketahui: ['Diameter pipa $d = 14\\text{ cm}$ ($r = 7\\text{ cm}$)', 'Panjang pipa $t = 50\\text{ cm}$', '$\\pi = \\frac{22}{7}$'],
      C_ditanyakan: 'Luas selimut pipa ($L_{\\text{selimut}}$).',
      D_rumus: ['$L_{\\text{selimut}} = \\pi \\times d \\times t = 2\\pi r t$'],
      E_penyelesaian: [
        'Substitusi diameter dan tinggi pipa: $L_{\\text{selimut}} = \\frac{22}{7} \\times 14 \\times 50$.',
        '$L_{\\text{selimut}} = 44 \\times 50 = 2.200\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Luas permukaan pipa yang dicat adalah $2.200\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$L_{\\text{selimut}} = \\pi d t = 2\\pi r t$',
        keteranganSimbol: ['$d$ = diameter', '$r$ = jari-jari', '$t$ = tinggi/panjang pipa'],
        kondisiPenggunaan: 'Digunakan untuk pipa berlubang, selongsong, atau bagian sisi tegak tabung.',
        kesalahanUmum: 'Memasukkan $d = 14\\text{ cm}$ ke rumus $2\\pi r t$ sehingga hasil menjadi dua kali lipat ($4.400\\text{ cm}^2$).',
      },
    },
  },
  {
    id: 24,
    group: 'B',
    subtopic: 'Luas Label atau Kertas Pembungkus Kaleng',
    hotsType: 'Pemodelan Masalah Nyata',
    contextIntro:
      'Sebuah pabrik makanan kaleng memproduksi kaleng susu berbentuk tabung berjari-jari $7\\text{ cm}$ dan tinggi $12\\text{ cm}$. Pabrik menempelkan label kertas mengelilingi selimut kaleng dengan menyisakan jarak $1\\text{ cm}$ dari tepi atas dan $1\\text{ cm}$ dari tepi bawah kaleng. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Berapakah total luas kertas label yang dibutuhkan untuk membungkus 10 buah kaleng susu tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Label Kemasan Kaleng Susu',
      variant: {
        shape: 'cylinder',
        radiusLabel: '7 cm',
        heightLabel: '12 cm',
        showLabelBand: true,
        caption: 'Label menyisakan 1 cm di bagian atas dan 1 cm di bagian bawah kaleng',
      },
    },
    options: ['$440\\text{ cm}^2$', '$4.400\\text{ cm}^2$', '$4.840\\text{ cm}^2$', '$5.280\\text{ cm}^2$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Label mengelilingi selimut kaleng secara penuh (keliling $= 2\\pi r$), tetapi tinggi label lebih pendek daripada tinggi kaleng karena ada batas kosong atas dan bawah.',
      B_diketahui: [
        'Jari-jari kaleng $r = 7\\text{ cm}$',
        'Tinggi kaleng $= 12\\text{ cm}$',
        'Sisa tepi atas $= 1\\text{ cm}$, sisa tepi bawah $= 1\\text{ cm}$',
        'Jumlah kaleng $= 10$ buah',
      ],
      C_ditanyakan: 'Total luas label kertas untuk 10 kaleng.',
      D_rumus: ['$t_{\\text{label}} = t_{\\text{kaleng}} - 1 - 1$', '$L_{\\text{label}} = 2\\pi r \\times t_{\\text{label}}$'],
      E_penyelesaian: [
        'Tentukan tinggi label kertas: $t_{\\text{label}} = 12 - 1 - 1 = 10\\text{ cm}$.',
        'Hitung luas label untuk 1 kaleng: $L_1 = 2 \\times \\frac{22}{7} \\times 7 \\times 10 = 44 \\times 10 = 440\\text{ cm}^2$.',
        'Hitung total luas label untuk 10 kaleng: $L_{\\text{total}} = 10 \\times 440 = 4.400\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Total luas kertas label yang dibutuhkan adalah $4.400\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$L_{\\text{label}} = 2\\pi r (t - s_{\\text{atas}} - s_{\\text{bawah}})$',
        keteranganSimbol: ['$s_{\\text{atas}}, s_{\\text{bawah}}$ = jarak kosong tepi atas dan bawah'],
        kondisiPenggunaan: 'Perhatikan apakah ada margin kosong pada label sebelum mengalikan dengan tinggi.',
        kesalahanUmum: 'Hanya mengurangi $1\\text{ cm}$ ($t_{\\text{label}} = 11\\text{ cm}$) atau memakai tinggi penuh $12\\text{ cm}$.',
      },
    },
  },
  {
    id: 25,
    group: 'B',
    subtopic: 'Penerapan Tabung dalam Kemasan Produk',
    hotsType: 'Perbandingan & Evaluasi Desain',
    contextIntro:
      'Sebuah perusahaan minuman di Batam menguji dua desain kaleng tabung tertutup penuh (Kemasan P dan Kemasan Q) untuk menentukan kemasan yang paling hemat bahan pelat aluminium. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Berdasarkan spesifikasi kedua desain kaleng pada tabel di atas, manakah kesimpulan perbandingan volume dan kebutuhan bahan (luas permukaan) yang BENAR?',
    stimulus: {
      type: 'table',
      title: 'Perbandingan Desain Kemasan Minuman',
      headers: ['Spesifikasi', 'Kemasan P', 'Kemasan Q'],
      rows: [
        ['Diameter ($d$)', '14 cm', '7 cm'],
        ['Tinggi ($t$)', '10 cm', '40 cm'],
        ['Tipe Kaleng', 'Tertutup penuh', 'Tertutup penuh'],
      ],
    },
    options: [
      'Volume Kemasan P lebih besar daripada Kemasan Q, tetapi bahan Kemasan Q lebih hemat.',
      'Volume Kemasan P dan Kemasan Q sama besar ($1.540\\text{ cm}^3$), dan Kemasan P lebih hemat bahan sebesar $209\\text{ cm}^2$.',
      'Volume Kemasan Q dua kali lipat Kemasan P karena tingginya empat kali lipat.',
      'Volume Kemasan P dan Kemasan Q sama besar, sehingga luas bahan yang dibutuhkan juga sama.',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Dua tabung dapat memiliki volume yang sama meskipun ukuran jari-jari dan tingginya berbeda, namun luas permukaannya (kebutuhan bahan kemasan) dapat berbeda jauh.',
      B_diketahui: [
        'Kemasan P: $d_P = 14\\text{ cm} \\Rightarrow r_P = 7\\text{ cm}$, $t_P = 10\\text{ cm}$',
        'Kemasan Q: $d_Q = 7\\text{ cm} \\Rightarrow r_Q = 3{,}5\\text{ cm}$, $t_Q = 40\\text{ cm}$',
      ],
      C_ditanyakan: 'Perbandingan volume dan luas permukaan Kemasan P dan Kemasan Q.',
      D_rumus: ['$V = \\pi r^2 t$', '$L = 2\\pi r(r + t)$'],
      E_penyelesaian: [
        'Volume P: $V_P = \\frac{22}{7} \\times 7^2 \\times 10 = 154 \\times 10 = 1.540\\text{ cm}^3$.',
        'Volume Q: $V_Q = \\frac{22}{7} \\times 3{,}5 \\times 3{,}5 \\times 40 = 11 \\times 3{,}5 \\times 40 = 1.540\\text{ cm}^3$. Ternyata volumenya sama!',
        'Luas permukaan P: $L_P = 2 \\times \\frac{22}{7} \\times 7 \\times (7 + 10) = 44 \\times 17 = 748\\text{ cm}^2$.',
        'Luas permukaan Q: $L_Q = 2 \\times \\frac{22}{7} \\times 3{,}5 \\times (3{,}5 + 40) = 22 \\times 43{,}5 = 957\\text{ cm}^2$.',
        'Selisih bahan $= 957 - 748 = 209\\text{ cm}^2$, jadi Kemasan P lebih hemat $209\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Volume Kemasan P dan Q sama besar ($1.540\\text{ cm}^3$), dan Kemasan P lebih hemat bahan sebesar $209\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$V = \\pi r^2 t,\\quad L = 2\\pi r(r + t)$',
        keteranganSimbol: ['$r$ = jari-jari', '$t$ = tinggi'],
        kondisiPenggunaan: 'Perbandingan efisiensi kemasan selalu menguji kapasitas ($V$) sekaligus luas bahan ($L$).',
        kesalahanUmum: 'Mengira volume sama berarti luas permukaan pasti sama.',
      },
    },
  },
  {
    id: 26,
    group: 'B',
    subtopic: 'Unsur Lingkaran',
    hotsType: 'Analisis Diagram Geometri',
    contextIntro:
      'Perhatikan gambar lingkaran berpusat di titik $O$. Ruas garis $AB$ melalui titik $O$, tali busur $AC$ menghubungkan titik $A$ dan $C$, dan ruas garis $OD$ tegak lurus terhadap $AC$ di titik $D$.',
    questionText:
      'Manakah identifikasi unsur-unsur lingkaran yang PALING TEPAT berdasarkan gambar tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Unsur-Unsur Lingkaran Pusat O',
      variant: {
        shape: 'circle',
        mode: 'elements',
        caption: 'AB melalui pusat O, AC tali busur, OD tegak lurus AC di D',
      },
    },
    options: [
      'Diameter $= AB$, Apotema $= OD$, Tali busur $= AC$, Juring $= \\text{daerah } BOC$',
      'Diameter $= AC$, Apotema $= OC$, Tali busur $= AB$, Tembereng $= \\text{daerah } BOC$',
      'Jari-jari $= OD$, Diameter $= AB$, Apotema $= AC$, Tali busur $= OC$',
      'Diameter $= AB$, Apotema $= OC$, Juring $= \\text{daerah } ACD$, Busur $= OD$',
    ],
    correctIndex: 0,
    explanation: {
      A_konsepDasar:
        'Pada lingkaran berpusat di $O$: diameter adalah tali busur terpanjang yang melalui $O$, apotema adalah jarak terpendek (tegak lurus) dari pusat $O$ ke tali busur, dan juring adalah daerah yang dibatasi dua jari-jari dan satu busur.',
      B_diketahui: [
        'Titik pusat $O$',
        'Garis $AB$ melalui $O$',
        '$AC$ menghubungkan dua titik pada lingkaran',
        '$OD \\perp AC$',
      ],
      C_ditanyakan: 'Pasangan nama unsur lingkaran yang benar sesuai gambar.',
      D_rumus: [
        'Diameter $= 2 \\times \\text{jari-jari}$ (melalui pusat $O$)',
        'Apotema $\\perp$ tali busur',
      ],
      E_penyelesaian: [
        '$AB$ menghubungkan dua titik pada lingkaran dan melalui pusat $O$, sehingga $AB$ adalah diameter.',
        '$AC$ menghubungkan dua titik pada lingkaran, sehingga $AC$ adalah tali busur.',
        '$OD$ ditarik dari pusat $O$ tegak lurus tali busur $AC$, sehingga $OD$ adalah apotema.',
        'Daerah yang dibatasi jari-jari $OB$, jari-jari $OC$, dan busur $BC$ adalah juring $BOC$.',
      ],
      F_hasilAkhir: 'Diameter $= AB$, Apotema $= OD$, Tali busur $= AC$, dan Juring $= \\text{daerah } BOC$.',
      G_highlight: {
        rumusUtama: '$\\text{Apotema } \\perp \\text{ Tali Busur}$',
        keteranganSimbol: ['$O$ = pusat lingkaran'],
        kondisiPenggunaan: 'Jangan tertukar antara jari-jari ($OA, OB, OC$) yang sampai ke lengkungan lingkaran dengan apotema ($OD$) yang berhenti di tali busur.',
        kesalahanUmum: 'Mengira daerah antara tali busur dan busur sebagai juring (seharusnya tembereng).',
      },
    },
  },
  {
    id: 27,
    group: 'B',
    subtopic: 'Daerah Lingkaran yang Diarsir',
    hotsType: 'Penalaran Geometri Komplemen',
    contextIntro:
      'Sebuah diagram taman berbentuk lingkaran berpusat di $O$ memiliki diameter $42\\text{ cm}$. Bagian juring dengan sudut pusat $120^\\circ$ dibiarkan putih (tidak diarsir), sedangkan sisa daerah lingkaran diberi arsiran. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Berapakah luas daerah lingkaran yang diarsir pada gambar tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Daerah Lingkaran yang Diarsir',
      variant: {
        shape: 'circle',
        mode: 'shaded-sector',
        diameterLabel: 'd = 42 cm',
        angleDeg: 120,
        caption: 'Juring bersudut pusat 120° tidak diarsir; sisa daerah lingkaran diarsir',
      },
    },
    options: ['$462\\text{ cm}^2$', '$693\\text{ cm}^2$', '$924\\text{ cm}^2$', '$1.386\\text{ cm}^2$'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Luas daerah yang diarsir dihitung dari proporsi sudut pusat bagian yang diarsir terhadap sudut satu putaran penuh ($360^\\circ$).',
      B_diketahui: [
        'Diameter $d = 42\\text{ cm} \\Rightarrow r = 21\\text{ cm}$',
        'Sudut daerah tidak diarsir $= 120^\\circ$',
        '$\\pi = \\frac{22}{7}$',
      ],
      C_ditanyakan: 'Luas daerah lingkaran yang diarsir.',
      D_rumus: [
        '$\\alpha_{\\text{arsir}} = 360^\\circ - 120^\\circ$',
        '$L_{\\text{arsir}} = \\frac{\\alpha_{\\text{arsir}}}{360^\\circ} \\times \\pi r^2$',
      ],
      E_penyelesaian: [
        'Tentukan jari-jari: $r = 42 : 2 = 21\\text{ cm}$.',
        'Sudut daerah yang diarsir $= 360^\\circ - 120^\\circ = 240^\\circ$.',
        'Bagian yang diarsir $= \\frac{240^\\circ}{360^\\circ} = \\frac{2}{3}$ lingkaran.',
        'Luas lingkaran penuh $= \\frac{22}{7} \\times 21 \\times 21 = 66 \\times 21 = 1.386\\text{ cm}^2$.',
        'Luas daerah yang diarsir $= \\frac{2}{3} \\times 1.386 = 2 \\times 462 = 924\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Luas daerah yang diarsir adalah $924\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$L_{\\text{juring}} = \\frac{\\alpha}{360^\\circ} \\times \\pi r^2$',
        keteranganSimbol: ['$\\alpha$ = sudut pusat daerah yang dihitung', '$r$ = jari-jari lingkaran'],
        kondisiPenggunaan: 'Periksa selalu apakah sudut yang diketahui milik daerah diarsir atau daerah putih.',
        kesalahanUmum: 'Menghitung juring $120^\\circ$ ($462\\text{ cm}^2$) padahal juring tersebut adalah bagian yang tidak diarsir.',
      },
    },
  },
  {
    id: 28,
    group: 'B',
    subtopic: 'Keliling Lingkaran',
    hotsType: 'Penerapan Gerak Putar Roda',
    contextIntro:
      'Andi mengendarai sepeda dari gerbang SMP Negeri 37 Batam menuju lapangan olahraga. Roda sepedanya memiliki jari-jari $35\\text{ cm}$ dan berputar menggelinding penuh tanpa selip sebanyak $250$ kali. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Berapakah jarak lintasan yang ditempuh sepeda Andi dalam satuan meter?',
    stimulus: {
      type: 'case-card',
      title: 'Catatan Pengukuran Roda Sepeda',
      cards: [
        {
          heading: 'Data Roda',
          rows: [
            { label: 'Jari-jari roda ($r$)', value: '35 cm' },
            { label: 'Nilai $\\pi$', value: '22/7' },
          ],
        },
        {
          heading: 'Catatan Perjalanan',
          rows: [
            { label: 'Banyak putaran ($n$)', value: '250 kali' },
            { label: 'Satuan diminta', value: 'meter (m)' },
          ],
        },
      ],
    },
    options: ['$275\\text{ m}$', '$550\\text{ m}$', '$1.100\\text{ m}$', '$5.500\\text{ m}$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Dalam satu kali putaran penuh, roda menempuh jarak sejauh keliling lingkarannya. Total jarak tempuh adalah hasil kali keliling roda dengan banyaknya putaran.',
      B_diketahui: ['$r = 35\\text{ cm}$', 'Banyak putaran $n = 250$', '$\\pi = \\frac{22}{7}$'],
      C_ditanyakan: 'Jarak lintasan dalam meter.',
      D_rumus: ['$K = 2\\pi r$', '$\\text{Jarak} = K \\times n$'],
      E_penyelesaian: [
        'Hitung keliling roda: $K = 2 \\times \\frac{22}{7} \\times 35 = 2 \\times 22 \\times 5 = 220\\text{ cm}$.',
        'Ubah ke meter: $220\\text{ cm} = 2{,}2\\text{ m}$.',
        'Hitung jarak tempuh: $2{,}2 \\times 250 = 550\\text{ m}$.',
      ],
      F_hasilAkhir: 'Jarak yang ditempuh sepeda Andi adalah $550\\text{ m}$.',
      G_highlight: {
        rumusUtama: '$\\text{Jarak} = 2\\pi r \\times n$',
        keteranganSimbol: ['$n$ = banyak putaran roda', '$K = 2\\pi r$ = jarak 1 putaran'],
        kondisiPenggunaan: 'Perhatikan konversi satuan $\\text{cm}$ ke $\\text{m}$ ($1\\text{ m} = 100\\text{ cm}$).',
        kesalahanUmum: 'Menggunakan luas lingkaran ($\\pi r^2$) untuk jarak tempuh atau lupa membagi 100 saat mengubah ke meter.',
      },
    },
  },
  {
    id: 29,
    group: 'B',
    subtopic: 'Luas Lingkaran',
    hotsType: 'Analisis Gabungan Bangun Datar',
    contextIntro:
      'Seorang desainer memotong kertas berbentuk persegi dengan panjang sisi $28\\text{ cm}$. Di dalam persegi tersebut digambar satu lingkaran terbesar yang tepat menyinggung keempat sisi persegi, lalu daerah di luar lingkaran (sudut-sudut persegi) diarsir. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Perhatikan gambar di atas. Berapakah luas daerah yang diarsir (di dalam persegi, di luar lingkaran)?',
    stimulus: {
      type: 'geometry',
      title: 'Persegi dengan Lingkaran Menyinggung Keempat Sisi',
      variant: {
        shape: 'circle',
        mode: 'square-minus-circle',
        sideLabel: '28 cm',
        caption: 'Lingkaran menyinggung keempat sisi persegi bersisi 28 cm',
      },
    },
    options: ['$128\\text{ cm}^2$', '$168\\text{ cm}^2$', '$216\\text{ cm}^2$', '$616\\text{ cm}^2$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Lingkaran terbesar yang menyinggung keempat sisi persegi memiliki diameter tepat sama dengan panjang sisi persegi. Luas daerah di luar lingkaran adalah luas persegi dikurangi luas lingkaran.',
      B_diketahui: ['Panjang sisi persegi $s = 28\\text{ cm}$', '$\\pi = \\frac{22}{7}$'],
      C_ditanyakan: 'Luas daerah yang diarsir ($L_{\\text{persegi}} - L_{\\text{lingkaran}}$).',
      D_rumus: ['$L_{\\text{persegi}} = s^2$', '$d = s \\Rightarrow r = \\frac{s}{2}$', '$L_{\\text{lingkaran}} = \\pi r^2$'],
      E_penyelesaian: [
        'Hitung luas persegi: $L_{\\text{persegi}} = 28 \\times 28 = 784\\text{ cm}^2$.',
        'Diameter lingkaran $= 28\\text{ cm}$, sehingga jari-jari $r = 14\\text{ cm}$.',
        'Hitung luas lingkaran: $L_{\\text{lingkaran}} = \\frac{22}{7} \\times 14 \\times 14 = 44 \\times 14 = 616\\text{ cm}^2$.',
        'Luas daerah yang diarsir $= 784 - 616 = 168\\text{ cm}^2$.',
      ],
      F_hasilAkhir: 'Luas daerah yang diarsir adalah $168\\text{ cm}^2$.',
      G_highlight: {
        rumusUtama: '$L_{\\text{arsir}} = s^2 - \\pi \\left(\\frac{s}{2}\\right)^2$',
        keteranganSimbol: ['$s$ = panjang sisi persegi sekaligus diameter lingkaran'],
        kondisiPenggunaan: 'Berlaku apabila lingkaran menyinggung keempat sisi persegi secara presisi.',
        kesalahanUmum: 'Menjawab $616\\text{ cm}^2$ (luas lingkaran putih) atau salah mengira $r = 28\\text{ cm}$.',
      },
    },
  },
  {
    id: 30,
    group: 'B',
    subtopic: 'Penerapan Luas dan Keliling Lingkaran pada Taman & Pagar',
    hotsType: 'Pemecahan Masalah & Biaya Kontekstual',
    contextIntro:
      'Halaman belakang sekolah memiliki taman baca berbentuk setengah lingkaran dengan diameter $28\\text{ m}$. Seluruh tepi taman tersebut (bagian lengkung dan bagian lurus diameternya) akan dipasangi pagar besi pembatas. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Jika biaya pembuatan dan pemasangan pagar adalah Rp45.000 per meter, berapakah total biaya yang harus disiapkan sekolah?',
    stimulus: {
      type: 'geometry',
      title: 'Taman Setengah Lingkaran',
      variant: {
        shape: 'circle',
        mode: 'semicircle-garden',
        diameterLabel: '28 m',
        caption: 'Pagar dipasang mengelilingi sisi lengkung dan sisi lurus taman',
      },
    },
    options: ['Rp1.980.000', 'Rp2.610.000', 'Rp3.240.000', 'Rp3.960.000'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Keliling bangun datar tertutup berbentuk setengah lingkaran tidak hanya terdiri atas panjang busur setengah lingkaran ($\\frac{1}{2} \\pi d$), tetapi juga harus ditambah panjang sisi lurus diameternya ($d$).',
      B_diketahui: ['Diameter taman $d = 28\\text{ m}$', 'Tarif pagar $= \\text{Rp}45.000/\\text{m}$', '$\\pi = \\frac{22}{7}$'],
      C_ditanyakan: 'Total biaya pemasangan pagar mengelilingi taman.',
      D_rumus: ['$K_{\\text{taman}} = \\frac{1}{2} \\pi d + d$', '$\\text{Biaya} = K_{\\text{taman}} \\times \\text{tarif}$'],
      E_penyelesaian: [
        'Hitung panjang pagar bagian lengkung: $\\frac{1}{2} \\times \\frac{22}{7} \\times 28 = 11 \\times 4 = 44\\text{ m}$.',
        'Tambahkan panjang sisi lurus diameter: $K_{\\text{taman}} = 44 + 28 = 72\\text{ m}$.',
        'Hitung total biaya: $72 \\times \\text{Rp}45.000 = \\text{Rp}3.240.000$.',
      ],
      F_hasilAkhir: 'Total biaya pemasangan pagar adalah Rp3.240.000.',
      G_highlight: {
        rumusUtama: '$K_{\\text{setengah lingkaran tertutup}} = \\frac{1}{2}\\pi d + d$',
        keteranganSimbol: ['$d$ = diameter taman'],
        kondisiPenggunaan: 'Selalu tambahkan $+ d$ saat memagari sekeliling bidang setengah lingkaran penuh.',
        kesalahanUmum: 'Lupa menjumlahkan panjang diameter $28\\text{ m}$ sehingga hanya mendapat Rp1.980.000.',
      },
    },
  },
  {
    id: 31,
    group: 'C',
    subtopic: 'Ciri-ciri Bangun Ruang Bola',
    hotsType: 'Evaluasi Konsep Geometri',
    contextIntro:
      'Dalam diskusi kelompok mengenai bangun ruang sisi lengkung, siswa membandingkan ciri-ciri bola terhadap tabung dan kerucut.',
    questionText:
      'Berdasarkan sifat geometris bangun ruang bola pada diagram, manakah kelompok pernyataan yang SEMUANYA BENAR?',
    stimulus: {
      type: 'geometry',
      title: 'Struktur Tiga Dimensi Bola',
      variant: {
        shape: 'sphere',
        radiusLabel: 'r',
        showCenterAndEquatorial: true,
        caption: 'Titik O adalah pusat bola; setiap titik di permukaan berjarak r dari O',
      },
    },
    options: [
      'Memiliki 1 sisi lengkung, tidak memiliki rusuk, tidak memiliki titik sudut, dan berjari-jari sama ke segala arah dari pusat.',
      'Memiliki 2 sisi lengkung, 1 rusuk ekuator di bagian tengah, dan tidak memiliki titik sudut.',
      'Memiliki 1 sisi lengkung, 1 rusuk lingkaran terbesar, dan 1 titik pusat yang menjadi titik sudut.',
      'Memiliki 1 sisi datar di bagian alas, 1 sisi lengkung, dan jari-jari yang selalu lebih besar dari diameternya.',
    ],
    correctIndex: 0,
    explanation: {
      A_konsepDasar:
        'Bola adalah bangun ruang tiga dimensi yang dibentuk oleh tak hingga lingkaran berjari-jari sama yang berpusat di satu titik yang sama ($O$).',
      B_diketahui: ['Bangun ruang bola dengan pusat $O$ dan jari-jari $r$'],
      C_ditanyakan: 'Ciri-ciri bangun ruang bola yang seluruhnya benar.',
      D_rumus: ['Sisi bola $= 1$', 'Rusuk $= 0$', 'Titik sudut $= 0$'],
      E_penyelesaian: [
        'Bola hanya memiliki 1 buah sisi berupa bidang lengkung tertutup sempurna.',
        'Garis ekuator pada gambar hanyalah garis bantu ilustrasi perspektif, bukan rusuk nyata; bola memiliki 0 rusuk dan 0 titik sudut.',
        'Setiap titik pada permukaan bola memiliki jarak yang sama terhadap titik pusat $O$, yaitu sebesar jari-jari $r$.',
      ],
      F_hasilAkhir: 'Memiliki 1 sisi lengkung, tidak memiliki rusuk, tidak memiliki titik sudut, dan berjari-jari sama ke segala arah dari pusat.',
      G_highlight: {
        rumusUtama: '$1\\text{ sisi lengkung},\\quad 0\\text{ rusuk},\\quad 0\\text{ titik sudut}$',
        keteranganSimbol: ['$O$ = pusat bola', '$r$ = jarak pusat ke permukaan bola'],
        kondisiPenggunaan: 'Membedakan bola utuh dari setengah bola padat (yang punya 2 sisi dan 1 rusuk).',
        kesalahanUmum: 'Mengira garis lingkaran ekuator pada gambar 3D merupakan rusuk bola.',
      },
    },
  },
  {
    id: 32,
    group: 'C',
    subtopic: 'Unsur dan Karakteristik Bola',
    hotsType: 'Penalaran Hubungan Keliling & Diameter',
    contextIntro:
      'Seorang siswa melilitkan seutas tali tepat mengelilingi bagian terbesar (lingkaran ekuator) sebuah bola globe. Panjang tali yang melingkari tepat satu kali putaran tersebut adalah $62{,}8\\text{ cm}$. (Gunakan $\\pi = 3{,}14$)',
    questionText:
      'Berdasarkan pengukuran tersebut, berapakah jari-jari dan diameter globe tersebut?',
    stimulus: {
      type: 'geometry',
      title: 'Pengukuran Lingkaran Terbesar Bola',
      variant: {
        shape: 'sphere',
        diameterLabel: 'd = ?',
        showCenterAndEquatorial: true,
        caption: 'Keliling lingkaran terbesar (garis putus/ekuator) = 62,8 cm',
      },
    },
    options: [
      'Jari-jari $5\\text{ cm}$ dan diameter $10\\text{ cm}$',
      'Jari-jari $10\\text{ cm}$ dan diameter $20\\text{ cm}$',
      'Jari-jari $15\\text{ cm}$ dan diameter $30\\text{ cm}$',
      'Jari-jari $20\\text{ cm}$ dan diameter $40\\text{ cm}$',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Lingkaran terbesar pada sebuah bola adalah irisan bidang yang melewati titik pusat bola, sehingga jari-jari dan diameter lingkaran tersebut sama persis dengan jari-jari dan diameter bola.',
      B_diketahui: ['Keliling lingkaran terbesar $K = 62{,}8\\text{ cm}$', '$\\pi = 3{,}14$'],
      C_ditanyakan: 'Jari-jari ($r$) dan diameter ($d$) bola.',
      D_rumus: ['$K = 2\\pi r$', '$d = 2r$'],
      E_penyelesaian: [
        'Substitusi keliling ke rumus: $62{,}8 = 2 \\times 3{,}14 \\times r$.',
        '$62{,}8 = 6{,}28 \\times r \\Rightarrow r = 62{,}8 : 6{,}28 = 10\\text{ cm}$.',
        'Diameter bola: $d = 2 \\times 10 = 20\\text{ cm}$.',
      ],
      F_hasilAkhir: 'Jari-jari bola adalah $10\\text{ cm}$ dan diameternya adalah $20\\text{ cm}$.',
      G_highlight: {
        rumusUtama: '$r = \\frac{K_{\\text{ekuator}}}{2\\pi}$',
        keteranganSimbol: ['$K_{\\text{ekuator}}$ = keliling lingkaran terbesar bola'],
        kondisiPenggunaan: 'Metode praktis menentukan ukuran bola fisik tanpa membelah bola.',
        kesalahanUmum: 'Mengira $K = \\pi r^2$ atau tertukar nilai $r$ dengan $d$.',
      },
    },
  },
  {
    id: 33,
    group: 'C',
    subtopic: 'Luas Permukaan Bola',
    hotsType: 'Pemecahan Masalah Kontekstual',
    contextIntro:
      'Atap sebuah bangunan serbaguna berbentuk setengah bola dengan jari-jari $7\\text{ m}$. Bagian luar lengkung kubah tersebut akan dicat dengan cat tahan air. Satu kaleng cat cukup untuk melapisi area seluas $22\\text{ m}^2$. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Berapa kaleng cat minimal yang harus dibeli agar seluruh bagian luar lengkung kubah dapat dicat sempurna?',
    stimulus: {
      type: 'geometry',
      title: 'Kubah Setengah Bola Berjari-jari 7 m',
      variant: {
        shape: 'sphere',
        radiusLabel: '7 m',
        isHemisphere: true,
        caption: 'Hanya bagian lengkung atas kubah yang dicat (bagian dasar tidak dicat)',
      },
    },
    options: ['7 kaleng', '14 kaleng', '21 kaleng', '28 kaleng'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Luas permukaan bola penuh adalah $4\\pi r^2$, sehingga luas selimut lengkung setengah bola (tanpa alas) adalah setengahnya, yaitu $2\\pi r^2$.',
      B_diketahui: [
        'Jari-jari kubah $r = 7\\text{ m}$',
        'Daya sebar 1 kaleng cat $= 22\\text{ m}^2$',
        '$\\pi = \\frac{22}{7}$',
      ],
      C_ditanyakan: 'Banyak kaleng cat yang dibutuhkan.',
      D_rumus: ['$L_{\\text{lengkung } \\frac{1}{2} \\text{ bola}} = 2\\pi r^2$', '$\\text{Banyak kaleng} = L \\div 22$'],
      E_penyelesaian: [
        'Hitung luas lengkung kubah: $L = 2 \\times \\frac{22}{7} \\times 7 \\times 7 = 44 \\times 7 = 308\\text{ m}^2$.',
        'Hitung kebutuhan kaleng cat: $308 : 22 = 14$ kaleng.',
      ],
      F_hasilAkhir: 'Dibutuhkan minimal 14 kaleng cat.',
      G_highlight: {
        rumusUtama: '$L_{\\frac{1}{2}\\text{ bola berongga}} = 2\\pi r^2$',
        keteranganSimbol: ['$r$ = jari-jari setengah bola'],
        kondisiPenggunaan: 'Gunakan $2\\pi r^2$ jika hanya sisi lengkung, atau $3\\pi r^2$ jika setengah bola padat ikut alas lingkarannya.',
        kesalahanUmum: 'Memakai rumus bola penuh $4\\pi r^2$ (28 kaleng) atau setengah bola padat $3\\pi r^2$ (21 kaleng).',
      },
    },
  },
  {
    id: 34,
    group: 'C',
    subtopic: 'Volume Bola',
    hotsType: 'Penerapan Hukum Archimedes & Volume',
    contextIntro:
      'Dalam praktikum IPA, seorang siswa memasukkan tiga buah bola besi identik ke dalam sebuah gelas ukur berisi air. Setiap bola besi memiliki jari-jari $3\\text{ cm}$. (Gunakan $\\pi = 3{,}14$)',
    questionText:
      'Jika air di gelas ukur tidak tumpah, berapakah kenaikan total volume air setelah ketiga bola tersebut tenggelam seluruhnya?',
    stimulus: {
      type: 'case-card',
      title: 'Data Percobaan Gelas Ukur',
      cards: [
        {
          heading: 'Spesifikasi Bola Besi',
          rows: [
            { label: 'Jumlah bola', value: '3 buah identik' },
            { label: 'Jari-jari tiap bola', value: '3 cm' },
            { label: 'Nilai $\\pi$', value: '3,14' },
          ],
        },
        {
          heading: 'Prinsip Fisika',
          rows: [
            { label: 'Kenaikan volume air', value: 'Sama dengan volume total 3 bola' },
          ],
        },
      ],
    },
    options: ['$37{,}68\\text{ cm}^3$', '$113{,}04\\text{ cm}^3$', '$226{,}08\\text{ cm}^3$', '$339{,}12\\text{ cm}^3$'],
    correctIndex: 3,
    explanation: {
      A_konsepDasar:
        'Benda padat yang tenggelam penuh memindahkan volume air sebesar volume benda tersebut. Volume 1 bola adalah $\\frac{4}{3}\\pi r^3$.',
      B_diketahui: ['Jumlah bola $= 3$', 'Jari-jari $r = 3\\text{ cm}$', '$\\pi = 3{,}14$'],
      C_ditanyakan: 'Kenaikan volume air total (volume 3 bola).',
      D_rumus: ['$V_{\\text{bola}} = \\frac{4}{3}\\pi r^3$', '$V_{\\text{total}} = 3 \\times V_{\\text{bola}}$'],
      E_penyelesaian: [
        'Hitung volume 1 bola: $V_1 = \\frac{4}{3} \\times 3{,}14 \\times 3^3 = \\frac{4}{3} \\times 3{,}14 \\times 27 = 4 \\times 3{,}14 \\times 9 = 113{,}04\\text{ cm}^3$.',
        'Hitung volume 3 bola: $V_{\\text{total}} = 3 \\times 113{,}04 = 339{,}12\\text{ cm}^3$.',
      ],
      F_hasilAkhir: 'Kenaikan volume air total adalah $339{,}12\\text{ cm}^3$.',
      G_highlight: {
        rumusUtama: '$V_{\\text{bola}} = \\frac{4}{3}\\pi r^3$',
        keteranganSimbol: ['$r$ = jari-jari bola'],
        kondisiPenggunaan: 'Perhatikan jumlah benda identik yang dicelupkan.',
        kesalahanUmum: 'Lupa mengalikan 3 bola ($113{,}04\\text{ cm}^3$) atau menggunakan rumus luas $4\\pi r^2$.',
      },
    },
  },
  {
    id: 35,
    group: 'C',
    subtopic: 'Luas Permukaan dan Volume Bola Berdasarkan Diameter',
    hotsType: 'Ketelitian Konversi Diameter ke Jari-jari',
    contextIntro:
      'Sebuah bola basket standar pertandingan memiliki diameter $21\\text{ cm}$. Produsen ingin menghitung kebutuhan kulit sintetis dan kapasitas udara di dalam bola tersebut. (Gunakan $\\pi = \\frac{22}{7}$)',
    questionText:
      'Pasangan luas permukaan dan volume bola basket tersebut berturut-turut adalah ....',
    stimulus: {
      type: 'geometry',
      title: 'Bola Basket Berdiameter 21 cm',
      variant: {
        shape: 'sphere',
        diameterLabel: 'd = 21 cm',
        showCenterAndEquatorial: true,
        caption: 'Diketahui diameter d = 21 cm (ubah ke jari-jari r terlebih dahulu)',
      },
    },
    options: [
      '$693\\text{ cm}^2$ dan $2.425{,}5\\text{ cm}^3$',
      '$1.386\\text{ cm}^2$ dan $4.851\\text{ cm}^3$',
      '$2.772\\text{ cm}^2$ dan $9.702\\text{ cm}^3$',
      '$5.544\\text{ cm}^2$ dan $38.808\\text{ cm}^3$',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Rumus luas permukaan dan volume bola menggunakan jari-jari $r = \\frac{1}{2} d$. Jika diameter $21\\text{ cm}$, maka $r = \\frac{21}{2}\\text{ cm} = 10{,}5\\text{ cm}$.',
      B_diketahui: ['Diameter bola $d = 21\\text{ cm}$', '$\\pi = \\frac{22}{7}$'],
      C_ditanyakan: 'Luas permukaan ($L$) dan volume ($V$) bola.',
      D_rumus: ['$r = \\frac{d}{2}$', '$L = 4\\pi r^2$', '$V = \\frac{4}{3}\\pi r^3$'],
      E_penyelesaian: [
        'Tentukan jari-jari dalam bentuk pecahan agar mudah disederhanakan: $r = \\frac{21}{2}\\text{ cm}$.',
        'Hitung luas permukaan: $L = 4 \\times \\frac{22}{7} \\times \\frac{21}{2} \\times \\frac{21}{2} = \\frac{4}{4} \\times 22 \\times 3 \\times 21 = 66 \\times 21 = 1.386\\text{ cm}^2$.',
        'Hitung volume: $V = \\frac{4}{3} \\times \\frac{22}{7} \\times \\frac{21}{2} \\times \\frac{21}{2} \\times \\frac{21}{2} = 11 \\times 21 \\times 21 = 11 \\times 441 = 4.851\\text{ cm}^3$.',
      ],
      F_hasilAkhir: 'Luas permukaan $1.386\\text{ cm}^2$ dan volume $4.851\\text{ cm}^3$.',
      G_highlight: {
        rumusUtama: '$L = \\pi d^2,\\quad V = \\frac{1}{6}\\pi d^3$',
        keteranganSimbol: ['$d$ = diameter bola', '$r = \\frac{d}{2}$'],
        kondisiPenggunaan: 'Menulis $r = \\frac{21}{2}$ sebagai pecahan sangat membantu pencoretan dengan $\\frac{22}{7}$.',
        kesalahanUmum: 'Langsung memasukkan $d = 21$ sebagai $r$, yang menghasilkan $5.544\\text{ cm}^2$ dan $38.808\\text{ cm}^3$.',
      },
    },
  },
  {
    id: 36,
    group: 'C',
    subtopic: 'Penerapan Perhitungan Bola dalam Kehidupan Sehari-hari',
    hotsType: 'Pemecahan Masalah Produksi',
    contextIntro:
      'Seorang pengrajin suvenir membuat lilin hias berbentuk bola sempurna berdiameter $6\\text{ cm}$. Saat ini tersedia bahan lilin cair sebanyak $2.260{,}8\\text{ cm}^3$ yang akan dicetak seluruhnya tanpa ada bahan tersisa. (Gunakan $\\pi = 3{,}14$)',
    questionText:
      'Berapa banyak lilin hias berbentuk bola yang dapat dicetak dari seluruh bahan lilin cair tersebut?',
    stimulus: {
      type: 'case-card',
      title: 'Produksi Lilin Hias Bola',
      cards: [
        {
          heading: 'Cetakan 1 Lilin Bola',
          rows: [
            { label: 'Diameter cetakan', value: '6 cm' },
            { label: 'Nilai $\\pi$', value: '3,14' },
          ],
        },
        {
          heading: 'Persediaan Bahan',
          rows: [
            { label: 'Total lilin cair', value: '2.260,8 cm³' },
          ],
        },
      ],
    },
    options: ['15 buah', '18 buah', '20 buah', '24 buah'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Banyaknya cetakan yang dihasilkan adalah total volume bahan yang tersedia dibagi dengan volume satu buah lilin bola.',
      B_diketahui: ['Diameter 1 lilin $= 6\\text{ cm} \\Rightarrow r = 3\\text{ cm}$', 'Volume bahan total $= 2.260{,}8\\text{ cm}^3$', '$\\pi = 3{,}14$'],
      C_ditanyakan: 'Banyak lilin bola yang dapat dicetak.',
      D_rumus: ['$V_{\\text{1 bola}} = \\frac{4}{3}\\pi r^3$', '$\\text{Banyak lilin} = \\frac{V_{\\text{bahan}}}{V_{\\text{1 bola}}}$'],
      E_penyelesaian: [
        'Tentukan jari-jari lilin: $r = 6 : 2 = 3\\text{ cm}$.',
        'Hitung volume 1 lilin bola: $V_1 = \\frac{4}{3} \\times 3{,}14 \\times 3^3 = 4 \\times 3{,}14 \\times 9 = 113{,}04\\text{ cm}^3$.',
        'Bagi volume bahan dengan volume 1 lilin: $2.260{,}8 : 113{,}04 = 20$ buah.',
      ],
      F_hasilAkhir: 'Banyak lilin hias berbentuk bola yang dapat dicetak adalah 20 buah.',
      G_highlight: {
        rumusUtama: '$N = V_{\\text{total}} \\div \\left(\\frac{4}{3}\\pi r^3\\right)$',
        keteranganSimbol: ['$N$ = jumlah benda yang dapat dicetak'],
        kondisiPenggunaan: 'Perhatikan apakah ukuran bola yang diberikan berupa diameter atau jari-jari.',
        kesalahanUmum: 'Menggunakan $r = 6\\text{ cm}$ sehingga volume 1 bola membesar 8 kali lipat.',
      },
    },
  },
];
