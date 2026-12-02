import type { Question } from '../types/quiz';

export const QUESTIONS_PART_3: Question[] = [
  {
    id: 37,
    group: 'D',
    subtopic: 'Membentuk Model Matematika dari Permasalahan Sehari-hari',
    hotsType: 'Pemodelan Matematis',
    contextIntro:
      'Dua orang siswa berbelanja makanan ringan di kantin SMP Negeri 37 Batam. Nota pembelian keduanya tersimpan seperti pada gambar di bawah.',
    questionText:
      'Jika $x$ menyatakan harga 1 kotak susu dan $y$ menyatakan harga 1 potong roti, manakah sistem persamaan linear dua variabel yang tepat memodelkan kedua nota pembelian tersebut?',
    stimulus: {
      type: 'receipt',
      title: 'Struk Kantin SMP Negeri 37 Batam',
      receipts: [
        {
          heading: 'Nota Pembelian 1',
          meta: 'Kasir Kantin · Pagi',
          items: [
            { name: 'Susu Kotak', qty: '3 kotak' },
            { name: 'Roti Isi', qty: '2 potong' },
          ],
          total: 'Rp34.000',
        },
        {
          heading: 'Nota Pembelian 2',
          meta: 'Kasir Kantin · Istirahat',
          items: [
            { name: 'Susu Kotak', qty: '2 kotak' },
            { name: 'Roti Isi', qty: '5 potong' },
          ],
          total: 'Rp41.000',
        },
      ],
    },
    options: [
      '$3x + 2y = 34.000$ dan $2x + 5y = 41.000$',
      '$2x + 3y = 34.000$ dan $5x + 2y = 41.000$',
      '$3x + 5y = 34.000$ dan $2x + 2y = 41.000$',
      '$5x + 7y = 75.000$ dan $x + y = 7.000$',
    ],
    correctIndex: 0,
    explanation: {
      A_konsepDasar:
        'Model matematika SPLDV dibentuk dengan menerjemahkan jumlah masing-masing barang dikalikan harga satuannya menjadi persamaan linear.',
      B_diketahui: [
        'Variabel $x$ = harga 1 kotak susu',
        'Variabel $y$ = harga 1 potong roti',
        'Nota 1: 3 susu + 2 roti = Rp34.000',
        'Nota 2: 2 susu + 5 roti = Rp41.000',
      ],
      C_ditanyakan: 'Sistem persamaan linear dua variabel yang sesuai dengan kedua nota.',
      D_rumus: ['$(\\text{jumlah } A)\\cdot x + (\\text{jumlah } B)\\cdot y = \\text{total harga}$'],
      E_penyelesaian: [
        'Dari Nota 1: 3 kotak susu ($3x$) ditambah 2 potong roti ($2y$) sama dengan Rp34.000, menjadi $3x + 2y = 34.000$.',
        'Dari Nota 2: 2 kotak susu ($2x$) ditambah 5 potong roti ($5y$) sama dengan Rp41.000, menjadi $2x + 5y = 41.000$.',
      ],
      F_hasilAkhir: 'Model matematikanya adalah $3x + 2y = 34.000$ dan $2x + 5y = 41.000$.',
      G_highlight: {
        rumusUtama: '$a_1x + b_1y = c_1$ dan $a_2x + b_2y = c_2$',
        keteranganSimbol: ['$x$ = harga susu', '$y$ = harga roti'],
        kondisiPenggunaan: 'Pastikan koefisien tiap variabel tidak tertukar antara barang pertama dan kedua.',
        kesalahanUmum: 'Menukar posisi koefisien $x$ dan $y$ menjadi $2x + 3y = 34.000$.',
      },
    },
  },
  {
    id: 38,
    group: 'D',
    subtopic: 'Menentukan Dua Variabel yang Tepat',
    hotsType: 'Identifikasi Variabel & Koefisien',
    contextIntro:
      'Petugas keamanan mencatat terdapat 45 unit kendaraan (terdiri atas sepeda motor roda 2 dan mobil roda 4) di area parkir. Setelah diperiksa, jumlah seluruh roda kendaraan tersebut adalah 120 buah.',
    questionText:
      'Untuk menentukan banyaknya masing-masing kendaraan dengan SPLDV, manakah pendefinisian variabel $x$ dan $y$ beserta sistem persamaannya yang PALING TEPAT?',
    stimulus: {
      type: 'case-card',
      title: 'Laporan Area Parkir',
      cards: [
        {
          heading: 'Data Kendaraan',
          rows: [
            { label: 'Jenis kendaraan', value: 'Sepeda motor & Mobil' },
            { label: 'Total unit kendaraan', value: '45 unit' },
            { label: 'Total seluruh roda', value: '120 roda' },
          ],
        },
        {
          heading: 'Aturan Roda',
          rows: [
            { label: 'Sepeda motor', value: '2 roda per unit' },
            { label: 'Mobil', value: '4 roda per unit' },
          ],
        },
      ],
    },
    options: [
      '$x =$ jumlah roda motor, $y =$ jumlah roda mobil; $x + y = 45$ dan $2x + 4y = 120$',
      '$x =$ banyak sepeda motor, $y =$ banyak mobil; $x + y = 45$ dan $2x + 4y = 120$',
      '$x =$ banyak sepeda motor, $y =$ banyak mobil; $x + y = 120$ dan $2x + 4y = 45$',
      '$x =$ tarif parkir motor, $y =$ tarif parkir mobil; $2x + 4y = 120$ dan $x + y = 45$',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Penentuan variabel harus merepresentasikan besaran yang dicari (banyaknya unit masing-masing jenis kendaraan), sehingga satuan koefisien pada kedua persamaan konsisten.',
      B_diketahui: [
        'Total unit kendaraan $= 45$',
        'Total roda $= 120$',
        '1 motor memiliki 2 roda; 1 mobil memiliki 4 roda',
      ],
      C_ditanyakan: 'Definisi variabel yang tepat dan pasangan persamaan SPLDV-nya.',
      D_rumus: [
        'Persamaan unit: $x + y = \\text{total kendaraan}$',
        'Persamaan roda: $2x + 4y = \\text{total roda}$',
      ],
      E_penyelesaian: [
        'Besaran yang dicari adalah banyaknya masing-masing kendaraan, maka $x =$ banyak sepeda motor dan $y =$ banyak mobil.',
        'Total kendaraan adalah 45 unit, sehingga $x + y = 45$.',
        'Setiap motor menyumbang 2 roda dan setiap mobil 4 roda, sehingga $2x + 4y = 120$.',
      ],
      F_hasilAkhir: '$x =$ banyak sepeda motor, $y =$ banyak mobil; $x + y = 45$ dan $2x + 4y = 120$.',
      G_highlight: {
        rumusUtama: '$x + y = 45$ dan $2x + 4y = 120$',
        keteranganSimbol: ['$x$ = banyak motor', '$y$ = banyak mobil'],
        kondisiPenggunaan: 'Periksa kesesuaian satuan ruas kiri dan kanan pada setiap persamaan.',
        kesalahanUmum: 'Mendefinisikan variabel sebagai jumlah roda atau tarif parkir yang tidak sesuai dengan penjumlahan $x + y = 45$.',
      },
    },
  },
  {
    id: 39,
    group: 'D',
    subtopic: 'Membuat Sistem Persamaan Linear Dua Variabel',
    hotsType: 'Pemodelan Geometri ke Aljabar',
    contextIntro:
      'Kebun apotek hidup SMP Negeri 37 Batam berbentuk persegi panjang dengan keliling $54\\text{ m}$. Diketahui selisih antara ukuran panjang ($p$) dan lebar ($l$) kebun tersebut adalah $5\\text{ m}$ ($p > l$).',
    questionText:
      'Manakah sistem persamaan linear dua variabel paling sederhana yang mewakili informasi ukuran kebun tersebut?',
    stimulus: {
      type: 'case-card',
      title: 'Spesifikasi Kebun Apotek Hidup',
      cards: [
        {
          heading: 'Informasi Ukuran',
          rows: [
            { label: 'Bentuk kebun', value: 'Persegi panjang ($p > l$)' },
            { label: 'Keliling total', value: '54 meter' },
            { label: 'Selisih panjang dan lebar', value: '5 meter' },
          ],
        },
      ],
    },
    options: [
      '$p + l = 54$ dan $p - l = 5$',
      '$p + l = 27$ dan $p - l = 5$',
      '$2p + l = 54$ dan $p + l = 5$',
      '$p \\times l = 54$ dan $p - l = 5$',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Keliling persegi panjang adalah $2(p + l)$, sehingga jumlah panjang dan lebarnya ($p + l$) adalah setengah dari keliling.',
      B_diketahui: ['Keliling persegi panjang $= 54\\text{ m}$', 'Selisih $p$ dan $l = 5\\text{ m}$ ($p > l$)'],
      C_ditanyakan: 'Bentuk paling sederhana dari SPLDV untuk $p$ dan $l$.',
      D_rumus: ['$K = 2(p + l) \\Rightarrow p + l = \\frac{K}{2}$'],
      E_penyelesaian: [
        'Dari keliling: $2(p + l) = 54$. Bagi kedua ruas dengan 2 diperoleh $p + l = 27$.',
        'Dari selisih panjang dan lebar ($p > l$): $p - l = 5$.',
      ],
      F_hasilAkhir: 'Sistem persamaannya adalah $p + l = 27$ dan $p - l = 5$.',
      G_highlight: {
        rumusUtama: '$p + l = \\frac{K}{2}$ dan $p - l = \\text{selisih}$',
        keteranganSimbol: ['$p$ = panjang', '$l$ = lebar', '$K$ = keliling'],
        kondisiPenggunaan: 'Sederhanakan $2(p + l) = K$ dengan membagi 2 agar lebih mudah dieliminasi.',
        kesalahanUmum: 'Langsung menulis $p + l = 54$ tanpa membagi keliling dengan 2.',
      },
    },
  },
  {
    id: 40,
    group: 'D',
    subtopic: 'Menentukan Harga Satu Barang Berdasarkan Dua Transaksi',
    hotsType: 'Pemecahan Masalah Transaksi',
    contextIntro:
      'Ibu membeli bahan pokok di sebuah toko sembako dalam dua hari berbeda seperti tertera pada dua struk belanja berikut.',
    questionText:
      'Berdasarkan informasi pada kedua struk belanja tersebut, berapakah harga 1 liter minyak goreng?',
    stimulus: {
      type: 'receipt',
      title: 'Struk Belanja Toko Sembako Harapan',
      receipts: [
        {
          heading: 'Struk Hari Senin',
          items: [
            { name: 'Beras Premium', qty: '4 kg' },
            { name: 'Minyak Goreng', qty: '2 liter' },
          ],
          total: 'Rp92.000',
        },
        {
          heading: 'Struk Hari Kamis',
          items: [
            { name: 'Beras Premium', qty: '2 kg' },
            { name: 'Minyak Goreng', qty: '3 liter' },
          ],
          total: 'Rp78.000',
        },
      ],
    },
    options: ['Rp14.000', 'Rp15.000', 'Rp16.000', 'Rp18.000'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Untuk mencari harga minyak goreng ($y$) secara langsung, eliminasi variabel harga beras ($x$) dengan menyamakan koefisien $x$ pada kedua persamaan.',
      B_diketahui: [
        'Misalkan $x =$ harga 1 kg beras, $y =$ harga 1 liter minyak goreng',
        'Persamaan (1): $4x + 2y = 92.000$',
        'Persamaan (2): $2x + 3y = 78.000$',
      ],
      C_ditanyakan: 'Harga 1 liter minyak goreng ($y$).',
      D_rumus: ['Metode eliminasi variabel $x$'],
      E_penyelesaian: [
        'Kalikan Persamaan (2) dengan 2 agar koefisien $x$ menjadi 4: $4x + 6y = 156.000$.',
        'Kurangkan hasil tersebut dengan Persamaan (1): $(4x + 6y) - (4x + 2y) = 156.000 - 92.000$.',
        '$4y = 64.000 \\Rightarrow y = 64.000 : 4 = 16.000$.',
        'Pengecekan: jika $y = 16.000$, maka $4x + 32.000 = 92.000 \\Rightarrow x = 15.000$, dan $2(15.000) + 3(16.000) = 78.000$ (cocok).',
      ],
      F_hasilAkhir: 'Harga 1 liter minyak goreng adalah Rp16.000.',
      G_highlight: {
        rumusUtama: 'Samakan koefisien variabel yang TIDAK ditanyakan untuk langsung menemukan yang ditanyakan',
        keteranganSimbol: ['$x$ = harga beras/kg', '$y$ = harga minyak/liter'],
        kondisiPenggunaan: 'Strategi mengeliminasi $x$ menghemat waktu ketika soal hanya menanyakan nilai $y$.',
        kesalahanUmum: 'Tertukar antara nilai $x$ (Rp15.000) dan nilai $y$ (Rp16.000).',
      },
    },
  },
  {
    id: 41,
    group: 'D',
    subtopic: 'Menentukan Harga Beberapa Barang',
    hotsType: 'Analisis Anggaran & Kembalian',
    contextIntro:
      'Sebuah kedai minuman sehat menyediakan paket menu jus mangga dan kue bolu dengan daftar harga promo seperti pada tabel.',
    questionText:
      'Andi memesan 4 gelas jus mangga dan 5 potong kue bolu, lalu membayar dengan selembar uang Rp100.000. Berapakah uang kembalian yang diterima Andi?',
    stimulus: {
      type: 'table',
      title: 'Daftar Paket Kedai Minuman Sehat',
      headers: ['Nama Paket', 'Jus Mangga', 'Kue Bolu', 'Harga Paket'],
      rows: [
        ['Paket Segar A', '3 gelas', '2 potong', 'Rp53.000'],
        ['Paket Segar B', '2 gelas', '3 potong', 'Rp52.000'],
      ],
    },
    options: ['Rp4.000', 'Rp6.000', 'Rp8.000', 'Rp10.000'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Bentuk SPLDV simetris $3x + 2y = 53.000$ dan $2x + 3y = 52.000$ dapat diselesaikan cepat dengan menjumlahkan dan mengurangkan kedua persamaan untuk memperoleh $x + y$ dan $x - y$.',
      B_diketahui: [
        '$x =$ harga 1 jus mangga, $y =$ harga 1 kue bolu',
        '$3x + 2y = 53.000$',
        '$2x + 3y = 52.000$',
        'Uang pembayaran $= \\text{Rp}100.000$',
      ],
      C_ditanyakan: 'Uang kembalian untuk pembelian $4x + 5y$.',
      D_rumus: ['Total belanja $= 4x + 5y$', 'Kembalian $= 100.000 - \\text{total belanja}$'],
      E_penyelesaian: [
        'Jumlahkan kedua persamaan: $5x + 5y = 105.000 \\Rightarrow x + y = 21.000$.',
        'Kurangkan kedua persamaan: $(3x + 2y) - (2x + 3y) = 53.000 - 52.000 \\Rightarrow x - y = 1.000$.',
        'Eliminasi $y$ dengan menjumlahkan $(x + y) + (x - y) = 21.000 + 1.000 \\Rightarrow 2x = 22.000 \\Rightarrow x = 11.000$.',
        'Substitusi ke $x + y = 21.000 \\Rightarrow y = 10.000$.',
        'Total harga 4 jus + 5 kue $= 4(11.000) + 5(10.000) = 44.000 + 50.000 = \\text{Rp}94.000$.',
        'Uang kembalian $= 100.000 - 94.000 = \\text{Rp}6.000$.',
      ],
      F_hasilAkhir: 'Uang kembalian yang diterima Andi adalah Rp6.000.',
      G_highlight: {
        rumusUtama: '$ax + by = p$ dan $bx + ay = q \\implies$ jumlahkan dan kurangkan keduanya',
        keteranganSimbol: ['$x$ = harga jus', '$y$ = harga kue'],
        kondisiPenggunaan: 'Trik penjumlahan dan pengurangan sangat cepat untuk koefisien yang bersilangan.',
        kesalahanUmum: 'Menjawab total harga belanjaan (Rp94.000) atau salah menghitung kembalian.',
      },
    },
  },
  {
    id: 42,
    group: 'D',
    subtopic: 'Permasalahan Tiket Anak-anak dan Dewasa',
    hotsType: 'Pemecahan Masalah Kontekstual',
    contextIntro:
      'Di loket Taman Edukasi Batam, tarif masuk dibedakan untuk tiket dewasa dan tiket anak-anak. Dua keluarga membeli tiket pada hari yang sama dengan rincian berikut.',
    questionText:
      'Jika rombongan sekolah membeli 1 tiket dewasa dan 4 tiket anak-anak, berapakah total biaya yang harus dibayar?',
    stimulus: {
      type: 'receipt',
      title: 'Loket Tiket Taman Edukasi Batam',
      receipts: [
        {
          heading: 'Keluarga Pak Budi',
          items: [
            { name: 'Tiket Dewasa', qty: '2 lembar' },
            { name: 'Tiket Anak-anak', qty: '3 lembar' },
          ],
          total: 'Rp135.000',
        },
        {
          heading: 'Keluarga Bu Sari',
          items: [
            { name: 'Tiket Dewasa', qty: '3 lembar' },
            { name: 'Tiket Anak-anak', qty: '2 lembar' },
          ],
          total: 'Rp150.000',
        },
      ],
    },
    options: ['Rp105.000', 'Rp114.000', 'Rp120.000', 'Rp129.000'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Tentukan harga satuan tiket dewasa ($d$) dan tiket anak-anak ($a$) menggunakan SPLDV, lalu hitung kombinasi pembelian $1d + 4a$.',
      B_diketahui: [
        '$2d + 3a = 135.000$',
        '$3d + 2a = 150.000$',
      ],
      C_ditanyakan: 'Biaya untuk 1 tiket dewasa dan 4 tiket anak-anak ($d + 4a$).',
      D_rumus: ['Eliminasi / substitusi SPLDV untuk mencari $d$ dan $a$'],
      E_penyelesaian: [
        'Jumlahkan kedua persamaan: $5d + 5a = 285.000 \\Rightarrow d + a = 57.000$.',
        'Kurangkan persamaan kedua dengan pertama: $(3d + 2a) - (2d + 3a) = 150.000 - 135.000 \\Rightarrow d - a = 15.000$.',
        'Jumlahkan $(d + a) + (d - a) = 57.000 + 15.000 \\Rightarrow 2d = 72.000 \\Rightarrow d = 36.000$.',
        'Diperoleh $a = 57.000 - 36.000 = 21.000$.',
        'Hitung biaya $1d + 4a = 36.000 + 4(21.000) = 36.000 + 84.000 = \\text{Rp}120.000$.',
      ],
      F_hasilAkhir: 'Total biaya untuk 1 tiket dewasa dan 4 tiket anak-anak adalah Rp120.000.',
      G_highlight: {
        rumusUtama: '$d = \\text{Rp}36.000,\\quad a = \\text{Rp}21.000 \\implies d + 4a = \\text{Rp}120.000$',
        keteranganSimbol: ['$d$ = harga tiket dewasa', '$a$ = harga tiket anak-anak'],
        kondisiPenggunaan: 'Periksa kembali nilai $d$ dan $a$ ke kedua struk awal sebelum menghitung pertanyaan.',
        kesalahanUmum: 'Salah mengalikan 4 tiket anak-anak dengan harga tiket dewasa.',
      },
    },
  },
  {
    id: 43,
    group: 'D',
    subtopic: 'Permasalahan Harga Buku dan Pensil',
    hotsType: 'Pemecahan Masalah Alat Tulis',
    contextIntro:
      'Koperasi SMP Negeri 37 Batam melayani pembelian alat tulis siswa. Rina membeli 5 buku tulis dan 4 pensil seharga Rp37.000, sedangkan Dimas membeli 3 buku tulis dan 2 pensil seharga Rp21.000.',
    questionText:
      'Jika Tono datang ke koperasi yang sama untuk membeli 2 buku tulis dan 3 pensil, berapakah jumlah uang yang harus dibayar Tono?',
    stimulus: {
      type: 'table',
      title: 'Catatan Transaksi Koperasi Sekolah',
      headers: ['Pembeli', 'Buku Tulis', 'Pensil', 'Total Bayar'],
      rows: [
        ['Rina', '5 buah', '4 buah', 'Rp37.000'],
        ['Dimas', '3 buah', '2 buah', 'Rp21.000'],
        ['Tono', '2 buah', '3 buah', '?'],
      ],
    },
    options: ['Rp17.000', 'Rp19.000', 'Rp21.000', 'Rp23.000'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Misalkan harga 1 buku tulis $= b$ dan 1 pensil $= p$. Eliminasi salah satu variabel untuk memperoleh harga satuan masing-masing.',
      B_diketahui: ['$5b + 4p = 37.000$', '$3b + 2p = 21.000$'],
      C_ditanyakan: 'Harga 2 buku tulis dan 3 pensil ($2b + 3p$).',
      D_rumus: ['Eliminasi $p$ dengan mengalikan persamaan kedua dengan 2'],
      E_penyelesaian: [
        'Kalikan persamaan Dimas dengan 2: $6b + 4p = 42.000$.',
        'Kurangkan dengan persamaan Rina: $(6b + 4p) - (5b + 4p) = 42.000 - 37.000 \\Rightarrow b = 5.000$.',
        'Substitusi $b = 5.000$ ke persamaan Dimas: $3(5.000) + 2p = 21.000 \\Rightarrow 15.000 + 2p = 21.000 \\Rightarrow 2p = 6.000 \\Rightarrow p = 3.000$.',
        'Hitung belanjaan Tono: $2b + 3p = 2(5.000) + 3(3.000) = 10.000 + 9.000 = \\text{Rp}19.000$.',
      ],
      F_hasilAkhir: 'Jumlah uang yang harus dibayar Tono adalah Rp19.000.',
      G_highlight: {
        rumusUtama: '$b = \\text{Rp}5.000,\\quad p = \\text{Rp}3.000$',
        keteranganSimbol: ['$b$ = harga 1 buku tulis', '$p$ = harga 1 pensil'],
        kondisiPenggunaan: 'Perhatikan kelipatan koefisien ($4p$ dan $2p$) agar eliminasi hanya memerlukan satu kali perkalian.',
        kesalahanUmum: 'Lupa mengalikan ruas kanan ($21.000 \\times 2$) saat menyamakan koefisien $p$.',
      },
    },
  },
  {
    id: 44,
    group: 'D',
    subtopic: 'Menentukan Harga Berdasarkan Kombinasi Pembelian',
    hotsType: 'Penalaran Kombinasi Paket',
    contextIntro:
      'Sebuah toko perlengkapan bulu tangkis menawarkan tiga paket pembelian raket dan tabung kok seperti pada tabel promosi berikut.',
    questionText:
      'Dengan menganggap tidak ada potongan harga tambahan di luar harga satuan normal tiap barang, berapakah harga Paket 3 yang wajar?',
    stimulus: {
      type: 'table',
      title: 'Daftar Paket Toko Olahraga Smash',
      headers: ['Paket', 'Raket', 'Tabung Kok', 'Harga'],
      rows: [
        ['Paket 1', '2 buah', '3 tabung', 'Rp490.000'],
        ['Paket 2', '3 buah', '2 tabung', 'Rp610.000'],
        ['Paket 3', '1 buah', '4 tabung', '?'],
      ],
    },
    options: ['Rp340.000', 'Rp370.000', 'Rp390.000', 'Rp410.000'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Dari Paket 1 dan Paket 2 diperoleh sistem persamaan linear untuk harga 1 raket ($r$) dan 1 tabung kok ($k$), kemudian dihitung nilai kombinasi Paket 3 ($r + 4k$).',
      B_diketahui: ['$2r + 3k = 490.000$', '$3r + 2k = 610.000$'],
      C_ditanyakan: 'Harga Paket 3 ($1r + 4k$).',
      D_rumus: ['Penjumlahan dan pengurangan dua persamaan simetris'],
      E_penyelesaian: [
        'Jumlahkan kedua persamaan: $5r + 5k = 1.100.000 \\Rightarrow r + k = 220.000$.',
        'Kurangkan Paket 2 dengan Paket 1: $r - k = 120.000$.',
        'Jumlahkan keduanya: $2r = 340.000 \\Rightarrow r = 170.000$.',
        'Substitusi ke $r + k = 220.000 \\Rightarrow k = 50.000$.',
        'Hitung Paket 3: $1(170.000) + 4(50.000) = 170.000 + 200.000 = \\text{Rp}370.000$.',
      ],
      F_hasilAkhir: 'Harga Paket 3 adalah Rp370.000.',
      G_highlight: {
        rumusUtama: '$r = \\text{Rp}170.000,\\quad k = \\text{Rp}50.000$',
        keteranganSimbol: ['$r$ = harga 1 raket', '$k$ = harga 1 tabung kok'],
        kondisiPenggunaan: 'Cocok untuk menentukan harga paket baru dari dua paket kombinasi yang diketahui.',
        kesalahanUmum: 'Salah mengurangi $610.000 - 490.000$ atau menukar nilai $r$ dan $k$.',
      },
    },
  },
  {
    id: 45,
    group: 'D',
    subtopic: 'Menyelesaikan SPLDV dengan Metode Eliminasi',
    hotsType: 'Analisis Kesalahan & Perhitungan Eliminasi',
    contextIntro:
      'Seorang siswa mengerjakan SPLDV $3x + 4y = 24$ dan $5x - 2y = 14$ menggunakan metode eliminasi seperti langkah pada tabel, namun melakukan kekeliruan di Langkah 2.',
    questionText:
      'Jika langkah eliminasi diperbaiki dengan benar, berapakah nilai dari $2x + y$?',
    stimulus: {
      type: 'table',
      title: 'Catatan Pengerjaan Metode Eliminasi',
      headers: ['Tahap', 'Langkah Siswa', 'Keterangan'],
      rows: [
        ['Persamaan awal', '$3x + 4y = 24$ dan $5x - 2y = 14$', 'Benar'],
        ['Langkah 1', 'Persamaan (2) dikali 2 menjadi $10x - 4y = 28$', 'Benar'],
        ['Langkah 2', 'Mengurangkan: $(3x + 4y) - (10x - 4y) = 24 - 28$', 'Keliru operasi!'],
      ],
    },
    options: ['$9$', '$10$', '$11$', '$14$'],
    correctIndex: 2,
    explanation: {
      A_konsepDasar:
        'Dalam metode eliminasi, jika tanda koefisien variabel yang akan dihilangkan BERLAWANAN ($+4y$ dan $-4y$), maka kedua persamaan harus DIJUMLAHKAN agar hasilnya menjadi $0$.',
      B_diketahui: ['Persamaan (1): $3x + 4y = 24$', 'Persamaan (2) $\\times 2$: $10x - 4y = 28$'],
      C_ditanyakan: 'Nilai dari $2x + y$ setelah eliminasi diperbaiki.',
      D_rumus: ['Eliminasi $+4y$ dan $-4y$ dengan penjumlahan'],
      E_penyelesaian: [
        'Perbaiki Langkah 2 dengan menjumlahkan kedua persamaan: $(3x + 4y) + (10x - 4y) = 24 + 28$.',
        '$13x = 52 \\Rightarrow x = 52 : 13 = 4$.',
        'Substitusi $x = 4$ ke Persamaan (1): $3(4) + 4y = 24 \\Rightarrow 12 + 4y = 24 \\Rightarrow 4y = 12 \\Rightarrow y = 3$.',
        'Hitung nilai $2x + y = 2(4) + 3 = 8 + 3 = 11$.',
      ],
      F_hasilAkhir: 'Nilai dari $2x + y$ adalah $11$.',
      G_highlight: {
        rumusUtama: 'Tanda sama ($+,+$ atau $-,-$) $\\to$ Kurangkan; Tanda beda ($+,-$) $\\to$ Jumlahkan',
        keteranganSimbol: ['$x, y$ = himpunan penyelesaian SPLDV'],
        kondisiPenggunaan: 'Aturan tanda dalam metode eliminasi mencegah munculnya koefisien ganda ($+8y$).',
        kesalahanUmum: 'Selalu mengurangkan dua persamaan tanpa melihat tanda koefisien variabel yang dieliminasi.',
      },
    },
  },
  {
    id: 46,
    group: 'D',
    subtopic: 'Menyelesaikan SPLDV dengan Metode Substitusi',
    hotsType: 'Penyelesaian Aljabar Substitusi',
    contextIntro:
      'Diketahui suatu sistem persamaan linear dua variabel berbentuk eksplisit:\n$$y = 3x - 5$$\n$$2x + 3y = 29$$',
    questionText:
      'Dengan menyelesaikan sistem persamaan tersebut menggunakan metode substitusi, berapakah nilai dari $5x - 2y$?',
    stimulus: {
      type: 'case-card',
      title: 'Sistem Persamaan Metode Substitusi',
      cards: [
        {
          heading: 'Persamaan 1 (Sudah Eksplisit)',
          rows: [{ label: 'Bentuk', value: '$y = 3x - 5$' }],
        },
        {
          heading: 'Persamaan 2',
          rows: [{ label: 'Bentuk', value: '$2x + 3y = 29$' }],
        },
      ],
    },
    options: ['$4$', '$6$', '$8$', '$12$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Metode substitusi sangat efisien ketika salah satu persamaan sudah menyatakan suatu variabel secara eksplisit ($y = \\dots$). Substitusikan bentuk tersebut ke persamaan lainnya.',
      B_diketahui: ['Persamaan (1): $y = 3x - 5$', 'Persamaan (2): $2x + 3y = 29$'],
      C_ditanyakan: 'Nilai dari $5x - 2y$.',
      D_rumus: ['Substitusi $y = 3x - 5$ ke $2x + 3y = 29$'],
      E_penyelesaian: [
        'Substitusi $y$ ke Persamaan (2): $2x + 3(3x - 5) = 29$.',
        'Jabarkan kurung: $2x + 9x - 15 = 29$.',
        '$11x = 29 + 15 \\Rightarrow 11x = 44 \\Rightarrow x = 4$.',
        'Substitusi $x = 4$ ke Persamaan (1): $y = 3(4) - 5 = 12 - 5 = 7$.',
        'Hitung nilai $5x - 2y = 5(4) - 2(7) = 20 - 14 = 6$.',
      ],
      F_hasilAkhir: 'Nilai dari $5x - 2y$ adalah $6$.',
      G_highlight: {
        rumusUtama: '$a x + b(mx + c) = d$',
        keteranganSimbol: ['$y = mx + c$ disubstitusikan lengkap ke dalam tanda kurung'],
        kondisiPenggunaan: 'Selalu gunakan tanda kurung saat mensubstitusikan ekspresi dua suku.',
        kesalahanUmum: 'Lupa mengalikan suku kedua ($-5$) dengan $3$ saat menjabarkan $3(3x - 5)$.',
      },
    },
  },
  {
    id: 47,
    group: 'D',
    subtopic: 'Menentukan Nilai x dan y',
    hotsType: 'Penyelesaian Bilangan Bulat Negatif',
    contextIntro:
      'Diberikan sistem persamaan linear dua variabel dengan konstanta bilangan bulat:\n$$4x - 3y = 18$$\n$$2x + 5y = -4$$',
    questionText:
      'Pasangan nilai $(x, y)$ yang memenuhi sistem persamaan linear tersebut adalah ....',
    stimulus: {
      type: 'case-card',
      title: 'SPLDV dengan Penyelesaian Bilangan Bulat',
      cards: [
        {
          heading: 'Persamaan Pertama',
          rows: [{ label: 'Persamaan (1)', value: '$4x - 3y = 18$' }],
        },
        {
          heading: 'Persamaan Kedua',
          rows: [{ label: 'Persamaan (2)', value: '$2x + 5y = -4$' }],
        },
      ],
    },
    options: [
      '$x = 3$ dan $y = 2$',
      '$x = 3$ dan $y = -2$',
      '$x = -3$ dan $y = 2$',
      '$x = 6$ dan $y = 2$',
    ],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Kita dapat menyamakan koefisien $x$ menjadi $4$ dengan mengalikan persamaan kedua oleh $2$, lalu berhati-hati dalam pengurangan bilangan bertanda negatif.',
      B_diketahui: ['$4x - 3y = 18$', '$2x + 5y = -4$'],
      C_ditanyakan: 'Nilai $x$ dan $y$ yang memenuhi sistem.',
      D_rumus: ['Eliminasi $x$ kemudian substitusi balik'],
      E_penyelesaian: [
        'Kalikan Persamaan (2) dengan 2: $4x + 10y = -8$.',
        'Kurangkan dengan Persamaan (1): $(4x + 10y) - (4x - 3y) = -8 - 18$.',
        '$10y + 3y = -26 \\Rightarrow 13y = -26 \\Rightarrow y = -2$.',
        'Substitusi $y = -2$ ke Persamaan (1): $4x - 3(-2) = 18 \\Rightarrow 4x + 6 = 18 \\Rightarrow 4x = 12 \\Rightarrow x = 3$.',
      ],
      F_hasilAkhir: 'Pasangan nilai yang memenuhi adalah $x = 3$ dan $y = -2$.',
      G_highlight: {
        rumusUtama: '$10y - (-3y) = 13y$',
        keteranganSimbol: ['$-(-a) = +a$'],
        kondisiPenggunaan: 'Perhatikan tanda negatif ganda saat mengurangkan suku negatif.',
        kesalahanUmum: 'Menulis $10y - 3y = 7y$ saat mengurangkan $-3y$.',
      },
    },
  },
  {
    id: 48,
    group: 'D',
    subtopic: 'Menentukan Hasil Perkalian x × y',
    hotsType: 'Operasi Lanjutan Penyelesaian SPLDV',
    contextIntro:
      'Diketahui $(x, y)$ merupakan himpunan penyelesaian dari sistem persamaan:\n$$5x + 2y = 26$$\n$$3x - 4y = 26$$',
    questionText:
      'Berdasarkan penyelesaian sistem persamaan di atas, berapakah hasil perkalian $x \\times y$?',
    stimulus: {
      type: 'case-card',
      title: 'Sistem Persamaan Linear',
      cards: [
        {
          heading: 'Sistem Persamaan',
          rows: [
            { label: 'Persamaan (1)', value: '$5x + 2y = 26$' },
            { label: 'Persamaan (2)', value: '$3x - 4y = 26$' },
          ],
        },
      ],
    },
    options: ['$-18$', '$-12$', '$12$', '$18$'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Selesaikan SPLDV untuk memperoleh nilai $x$ dan $y$ terlebih dahulu, kemudian kalikan kedua nilai tersebut.',
      B_diketahui: ['$5x + 2y = 26$', '$3x - 4y = 26$'],
      C_ditanyakan: 'Hasil perkalian $x \\times y$.',
      D_rumus: ['Eliminasi $y$ dengan mengalikan Persamaan (1) oleh $2$'],
      E_penyelesaian: [
        'Kalikan Persamaan (1) dengan 2: $10x + 4y = 52$.',
        'Jumlahkan dengan Persamaan (2): $(10x + 4y) + (3x - 4y) = 52 + 26$.',
        '$13x = 78 \\Rightarrow x = 6$.',
        'Substitusi $x = 6$ ke Persamaan (1): $5(6) + 2y = 26 \\Rightarrow 30 + 2y = 26 \\Rightarrow 2y = -4 \\Rightarrow y = -2$.',
        'Hitung hasil kali: $x \\times y = 6 \\times (-2) = -12$.',
      ],
      F_hasilAkhir: 'Hasil perkalian $x \\times y$ adalah $-12$.',
      G_highlight: {
        rumusUtama: '$x = 6,\\ y = -2 \\implies x \\times y = -12$',
        keteranganSimbol: ['Bilangan positif dikalikan bilangan negatif menghasilkan bilangan negatif'],
        kondisiPenggunaan: 'Uji balik nilai $(6, -2)$ ke persamaan kedua: $3(6) - 4(-2) = 18 + 8 = 26$ (benar).',
        kesalahanUmum: 'Salah tanda pada $2y = 26 - 30$ sehingga mengira $y = +2$.',
      },
    },
  },
  {
    id: 49,
    group: 'D',
    subtopic: 'Menguji Kebenaran Suatu Model Matematika',
    hotsType: 'Evaluasi & Verifikasi Model',
    contextIntro:
      'Jumlah uang tabungan Raka ($r$) dan Sinta ($s$) adalah Rp180.000. Diketahui bahwa dua kali uang Raka dikurangi uang Sinta sama dengan Rp120.000. Empat siswa mengusulkan model matematika serta nilai tabungan masing-masing pada tabel berikut.',
    questionText:
      'Berdasarkan informasi kasus tersebut, manakah model matematika dan pasangan nilai tabungan yang BENAR?',
    stimulus: {
      type: 'table',
      title: 'Uji Kebenaran Model Matematika Siswa',
      headers: ['Usulan', 'Model Persamaan 1', 'Model Persamaan 2', 'Hasil Uji ($r, s$)'],
      rows: [
        ['Model A', '$r + s = 180.000$', '$2r - s = 120.000$', '$r = 100.000, s = 80.000$'],
        ['Model B', '$r + s = 180.000$', '$r - 2s = 120.000$', '$r = 160.000, s = 20.000$'],
        ['Model C', '$2r + s = 180.000$', '$r - s = 120.000$', '$r = 100.000, s = -20.000$'],
        ['Model D', '$r + s = 180.000$', '$2r + s = 120.000$', '$r = 60.000, s = 120.000$'],
      ],
    },
    options: ['Model A', 'Model B', 'Model C', 'Model D'],
    correctIndex: 0,
    explanation: {
      A_konsepDasar:
        'Suatu model matematika dikatakan benar jika seluruh persamaan mewakili kalimat soal secara tepat DAN solusi yang dihasilkan memenuhi semua syarat konteks (uang bernilai non-negatif serta memenuhi kedua persamaan).',
      B_diketahui: [
        'Jumlah tabungan $r + s = 180.000$',
        'Dua kali uang Raka dikurangi uang Sinta $= 120.000$',
      ],
      C_ditanyakan: 'Usulan model matematika dan hasil uji yang benar.',
      D_rumus: ['$r + s = 180.000$', '$2r - s = 120.000$'],
      E_penyelesaian: [
        'Kalimat "jumlah uang Raka dan Sinta adalah Rp180.000" diterjemahkan menjadi $r + s = 180.000$.',
        'Kalimat "dua kali uang Raka dikurangi uang Sinta adalah Rp120.000" diterjemahkan menjadi $2r - s = 120.000$.',
        'Eliminasi $s$ dengan menjumlahkan keduanya: $3r = 300.000 \\Rightarrow r = 100.000$.',
        'Substitusi ke persamaan pertama: $100.000 + s = 180.000 \\Rightarrow s = 80.000$.',
        'Uji ke persamaan kedua: $2(100.000) - 80.000 = 120.000$ (terbukti benar). Model B keliru mengalikan 2 pada $s$, Model C menghasilkan nilai negatif, dan Model D keliru tanda operasi.',
      ],
      F_hasilAkhir: 'Model matematika dan hasil uji yang benar adalah Model A.',
      G_highlight: {
        rumusUtama: '$r + s = 180.000$ dan $2r - s = 120.000$',
        keteranganSimbol: ['$r$ = tabungan Raka', '$s$ = tabungan Sinta'],
        kondisiPenggunaan: 'Uji selalu hasil akhir ke kedua kalimat soal untuk memverifikasi kebenaran model.',
        kesalahanUmum: 'Tidak mengecek ulang hasil ke persamaan kedua atau tidak menyadari nilai negatif tidak masuk akal untuk uang tabungan.',
      },
    },
  },
  {
    id: 50,
    group: 'D',
    subtopic: 'Menafsirkan Hasil Penyelesaian SPLDV Sesuai Konteks Masalah',
    hotsType: 'Penalaran HOTS & Pengambilan Keputusan Anggaran',
    contextIntro:
      'Panitia acara perpisahan kelas IX memesan kaos seragam di sebuah konveksi. Total biaya cetak terdiri atas biaya desain tetap ($b$) ditambah biaya per kaos ($a$). Data penawaran harga dari konveksi tertera pada tabel.',
    questionText:
      'Jika panitia memiliki batas anggaran maksimal Rp2.100.000, berapa maksimal jumlah kaos yang dapat dipesan sesuai struktur biaya tersebut?',
    stimulus: {
      type: 'table',
      title: 'Penawaran Biaya Cetak Konveksi Batam',
      headers: ['Paket Pesanan', 'Banyak Kaos', 'Total Biaya'],
      rows: [
        ['Penawaran 1', '20 kaos', 'Rp1.300.000'],
        ['Penawaran 2', '35 kaos', 'Rp1.900.000'],
        ['Batas Anggaran Panitia', '? kaos', 'Maksimal Rp2.100.000'],
      ],
      footnote: 'Total biaya = (banyak kaos × biaya per kaos) + biaya desain tetap',
    },
    options: ['38 kaos', '40 kaos', '42 kaos', '45 kaos'],
    correctIndex: 1,
    explanation: {
      A_konsepDasar:
        'Permasalahan biaya tetap dan biaya variabel per unit dapat dimodelkan sebagai SPLDV $n\\cdot a + b = \\text{Total}$, lalu hasilnya ditafsirkan untuk menentukan kapasitas maksimum pesanan berdasarkan anggaran.',
      B_diketahui: [
        'Misalkan $a =$ biaya per kaos, $b =$ biaya desain tetap',
        'Penawaran 1: $20a + b = 1.300.000$',
        'Penawaran 2: $35a + b = 1.900.000$',
        'Anggaran maksimal $= \\text{Rp}2.100.000$',
      ],
      C_ditanyakan: 'Jumlah maksimal kaos ($n$) dengan anggaran Rp2.100.000.',
      D_rumus: ['$n\\cdot a + b = 2.100.000$'],
      E_penyelesaian: [
        'Eliminasi $b$ dengan mengurangkan Penawaran 2 dan Penawaran 1: $(35a + b) - (20a + b) = 1.900.000 - 1.300.000$.',
        '$15a = 600.000 \\Rightarrow a = 40.000$ (biaya per kaos Rp40.000).',
        'Cari biaya tetap $b$: $20(40.000) + b = 1.300.000 \\Rightarrow 800.000 + b = 1.300.000 \\Rightarrow b = 500.000$ (biaya desain tetap Rp500.000).',
        'Hitung jumlah kaos untuk anggaran Rp2.100.000: $40.000n + 500.000 = 2.100.000$.',
        '$40.000n = 1.600.000 \\Rightarrow n = 40$ kaos.',
      ],
      F_hasilAkhir: 'Maksimal jumlah kaos yang dapat dipesan adalah 40 kaos.',
      G_highlight: {
        rumusUtama: '$\\text{Total Biaya} = a\\cdot n + b$',
        keteranganSimbol: ['$a$ = biaya per unit', '$n$ = banyak kaos', '$b$ = biaya tetap'],
        kondisiPenggunaan: 'Pisahkan terlebih dahulu biaya tetap sebelum membagi sisa anggaran dengan biaya satuan.',
        kesalahanUmum: 'Menggunakan perbandingan senilai langsung ($20/1.300.000$) tanpa memisahkan biaya tetap $b$.',
      },
    },
  },
];
