-- 0013_evergreen_p1.sql: 10 artikel evergreen P1 (kontribusi kakmaruf).
-- Diterbitkan 2026-12-02. Tanpa sampul (cover_data NULL) — sampul menyusul.
-- permalink_slug = slug SEO; slug internal tetap kontribusi-<judul>-<uuid>.

-- Database baru (lokal/preview) tidak punya akun penulis ini, sehingga INSERT
-- di bawah melanggar foreign key. Buat akun pengganti yang tidak bisa login;
-- di database yang sudah punya akunnya, pernyataan ini tidak melakukan apa pun.
INSERT INTO users (id, username, name, password_salt, password_hash, recovery_code_hash, created_at)
SELECT '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'penulis_awal', 'Penulis Awal',
  '00000000000000000000000000000000',
  '0000000000000000000000000000000000000000000000000000000000000000',
  '0000000000000000000000000000000000000000000000000000000000000000',
  '2026-12-02T00:00:00.000Z'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE id = '25bd39ec-4fde-4db9-9e0b-0232f797223c');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-0204a877-1a62-4cc6-b851-4b4cfd2c12ef', 'kontribusi-teks-sumpah-pemuda-1928-naskah-asli-dan-ejaan-se-0204a877-1a62-4cc6-b851-4b4cfd2c12ef', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Teks Sumpah Pemuda 1928: Naskah Asli dan Ejaan Sekarang', 'c1', 'Teks Sumpah Pemuda 1928 lengkap: naskah asli ejaan Van Ophuijsen dan versi ejaan sekarang, plus sejarah Kongres Pemuda II dan cara memakainya di latihan Pramuka.', 'Setiap menjelang akhir Oktober, satu teks selalu dicari pembina dan anggota Pramuka: teks Sumpah Pemuda 1928. Naskah ini hampir selalu dibacakan dalam upacara peringatan Hari Sumpah Pemuda dan dipakai sebagai bahan renungan di latihan. Masalahnya, teks yang beredar di internet tidak selalu sama: ada yang memakai ejaan lama, ada yang memakai ejaan baru, dan ada pula yang tercampur. Artikel ini menyajikan keduanya secara berdampingan, supaya pembina bisa menyalin dengan tenang dan anggota bisa memahami isinya.

Naskah asli Sumpah Pemuda 1928 dalam ejaan Van Ophuijsen, ejaan yang berlaku pada masa itu, berbunyi sebagai berikut.

Pertama: Kami poetra dan poetri Indonesia, mengakoe bertoempah darah jang satoe, tanah air Indonesia.

Kedoea: Kami poetra dan poetri Indonesia, mengakoe berbangsa jang satoe, bangsa Indonesia.

Ketiga: Kami poetra dan poetri Indonesia, mendjoendjoeng bahasa persatoean, bahasa Indonesia.

Naskah yang sama dalam ejaan sekarang, yaitu ejaan yang dipakai dalam upacara dan buku pelajaran masa kini, berbunyi sebagai berikut.

Pertama: Kami putra dan putri Indonesia, mengaku bertumpah darah yang satu, tanah air Indonesia.

Kedua: Kami putra dan putri Indonesia, mengaku berbangsa yang satu, bangsa Indonesia.

Ketiga: Kami putra dan putri Indonesia, menjunjung bahasa persatuan, bahasa Indonesia.

Untuk upacara dan pembacaan di depan umum, pakailah versi ejaan sekarang. Versi ejaan asli cukup ditampilkan sebagai bahan belajar, misalnya ditempel berdampingan dengan versi sekarang di papan pengumuman sanggar, supaya anggota melihat sendiri bagaimana bahasa Indonesia berubah dari masa ke masa.

Perbedaan ejaan lama dan ejaan sekarang mudah dikenali bila tahu polanya. Perhatikan perubahan-perubahan berikut ini.

• oe dibaca u: poetra menjadi putra, bertoempah menjadi bertumpah.
• dj dibaca j: mendjoendjoeng menjadi menjunjung, jang menjadi yang.
• Kedoea ditulis Kedua, dan persatoean ditulis persatuan.

Satu hal yang perlu dicatat dengan jujur: pada prasasti di dinding Museum Sumpah Pemuda, butir pertama tertulis "tanah Indonesia" tanpa kata "air", sedangkan banyak sumber lain, termasuk kutipan dari lembaga negara, menulis "tanah air Indonesia". Perbedaan satu kata ini sudah lama beredar dan keduanya sama-sama dapat ditemukan di sumber yang dapat dipercaya. Untuk keperluan upacara, versi "tanah air Indonesia" adalah yang paling umum dibacakan. Pembina tidak perlu memperdebatkannya di depan anggota; cukup sampaikan bahwa naskah aslinya memakai ejaan lama dan ada sedikit perbedaan penulisan antar sumber.

Sejarah singkat di balik naskah ini juga layak diceritakan kepada anggota. Sumpah Pemuda adalah hasil Kongres Pemuda II yang berlangsung pada 27 sampai 28 Oktober 1928 di Batavia, yang kini bernama Jakarta. Sidang terakhir digelar pada 28 Oktober 1928 di Gedung Indonesische Clubgebouw, Jalan Kramat Raya nomor 106, yang kini menjadi Museum Sumpah Pemuda. Rumusan ikrar ini ditulis oleh Mohammad Yamin, sekretaris kongres, lalu dibacakan oleh ketua kongres, Soegondo Djojopuspito. Nama resmi dokumennya adalah Poetoesan Congres Pemoeda-Pemoeda Indonesia, atau Putusan Kongres Pemuda-Pemuda Indonesia dalam ejaan sekarang. Istilah "Sumpah Pemuda" sendiri tidak tertulis dalam putusan kongres itu; sebutan itu diberikan kemudian oleh masyarakat. Pada malam yang sama, lagu Indonesia Raya karya W. R. Supratman pertama kali diperdengarkan di hadapan peserta kongres, hanya dalam bentuk instrumental tanpa lirik.

Makna tiga butir Sumpah Pemuda dapat dijelaskan dengan bahasa sederhana kepada anggota dari golongan mana pun. Butir pertama tentang satu tanah air menegaskan bahwa dari Sabang sampai Merauke, tempat berpijak kita adalah Indonesia yang sama. Butir kedua tentang satu bangsa menegaskan bahwa apa pun suku dan daerah asalnya, para pemuda itu mengaku sebagai satu bangsa Indonesia. Butir ketiga tentang satu bahasa menegaskan bahwa bahasa Indonesia dijunjung sebagai bahasa persatuan. Tiga butir ini saling menguatkan: tanah air tanpa bangsa yang bersatu akan rapuh, dan bangsa tanpa bahasa persatuan akan sulit bergerak bersama.

Di lingkungan Pramuka, Sumpah Pemuda bukan sekadar hafalan untuk upacara. Nilai-nilainya sejalan dengan janji dan kode kehormatan yang sudah dihayati anggota setiap hari. Pembina dapat mengaitkannya dengan Tri Satya dan Dwi Satya (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka) serta Dasa Darma (https://www.pramuka.net/bacaan/dasa-darma-pramuka), misalnya Dharma tentang cinta tanah air dan bangsa, supaya anggota melihat bahwa ikrar tahun 1928 itu masih hidup dalam latihan mereka. Latar sejarah gerakan kepanduan dan kebangsaan juga dapat dibaca lebih lanjut dalam artikel Sejarah Gerakan Pramuka Indonesia (https://www.pramuka.net/artikel/sejarah-gerakan-pramuka-indonesia).

Agar naskah ini benar-benar bermanfaat, ada beberapa cara praktis memakainya di gugus depan. Pertama, jadikan pembacaan Sumpah Pemuda sebagai bagian tetap upacara peringatan setiap akhir Oktober, dengan petugas pembaca yang sudah berlatih terlebih dahulu. Kedua, adakan kuis singkat seusai pembacaan: siapa perumus naskahnya, di mana kongres digelar, dan apa arti tiap butir menurut anggota sendiri. Ketiga, untuk regu Penggalang, tugaskan mereka menyalin kedua versi ejaan ke dalam buku saku regu, seperti yang dibahas dalam artikel Buku Saku Regu (https://www.pramuka.net/bacaan/buku-saku-regu), supaya naskah ini selalu tersedia saat dibutuhkan.

Beberapa kesalahan yang paling sering muncul dalam penyalinan naskah ini patut diwaspadai. Kata "poetra" kadang ditulis "poetera" dengan tambahan huruf e, dan keduanya beredar di berbagai sumber; untuk konsistensi, artikel ini memakai "poetra" sesuai prasasti museum. Kata "Kedoea" sering salah ditulis "Kedua" dalam versi ejaan lama, padahal keduanya adalah dua ejaan yang berbeda dan tidak boleh dicampur dalam satu naskah. Kesalahan lain adalah menambahkan kata-kata yang tidak ada dalam naskah, misalnya sisipan pembuka atau penutup karangan sendiri. Bila pembina ingin menambahkan kata pembuka, sampaikan sebagai pengantar lisan yang terpisah, dan bacakan naskahnya persis seperti tertulis.

Sumpah Pemuda 1928 adalah ikrar yang singkat, hanya tiga kalimat, tetapi telah menyatukan pemuda dari berbagai daerah jauh sebelum Indonesia merdeka. Tugas kita hari ini bukan sekadar membacakannya setahun sekali, melainkan menjaga isinya tetap hidup: satu tanah air yang dirawat, satu bangsa yang rukun, dan satu bahasa yang dipakai dengan bangga.', 879, NULL, '["Sumpah Pemuda", "teks Sumpah Pemuda 1928", "Kongres Pemuda II", "Hari Sumpah Pemuda", "sejarah Indonesia"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'teks-sumpah-pemuda-1928');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-1b8e789c-f48d-4d5c-8849-1740e07c7d68', 'kontribusi-pionering-pramuka-panduan-praktis-untuk-pemula-1b8e789c-f48d-4d5c-8849-1740e07c7d68', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Pionering Pramuka: Panduan Praktis untuk Pemula', 'c3', 'Panduan pionering pramuka untuk pemula: pengertian, simpul dan ikatan dasar, alat, contoh proyek menara dan jembatan, serta keselamatan berlatih.', 'Pionering pramuka adalah salah satu keterampilan paling khas dalam kepramukaan: membangun sesuatu yang berguna hanya dari tongkat kayu dan tali. Menara pandang, jembatan tali, tandu darurat, gapura perkemahan, sampai tiang bendera, semuanya berawal dari dua bahan sederhana itu, dirangkai dengan simpul dan ikatan.

Kata pionering berasal dari kata pioneer, yang berarti pelopor atau perintis jalan. Dulu, keterampilan ini dipakai pasukan perintis untuk membuka jalan bagi rombongan di belakangnya, membangun jembatan dan menyiapkan perkemahan dari bahan sekitar. Semangat yang sama hidup sampai sekarang: anggota Pramuka belajar mandiri dan kreatif dengan bahan seadanya.

Apa itu pionering, dan mengapa ia dilatih

Secara sederhana, pionering adalah seni merangkai tongkat dan tali menjadi struktur yang berdiri kokoh dan bisa dipakai. Ia bukan sekadar membuat bangunan untuk lomba: pionering melatih perencanaan, ketelitian, kesabaran, dan kerja sama regu, karena satu ikatan longgar bisa membuat seluruh bangunan goyah.

Manfaatnya juga terasa di luar perkemahan: tandu darurat saat menolong korban, tiang jemuran, sampai tiang bendera. Itulah sebabnya pionering dikenalkan sejak Siaga dan terus diasah sampai Penegak dan Pandega.

Tali, simpul, dan ikatan: tiga hal yang berbeda

Sebelum memegang tongkat, pahami dulu tiga istilah yang sering tertukar. Tali adalah bendanya, yaitu bahan penghubungnya. Simpul adalah hubungan antara tali dengan tali, misalnya untuk menyambung dua utas tali. Ikatan adalah hubungan antara tali dengan benda lain, misalnya tongkat kayu atau bambu.

Simpul yang umum dipakai antara lain simpul mati untuk menyambung dua tali sama besar dan kering, simpul hidup yang kuat tetapi mudah dilepas, simpul anyam untuk menyambung dua tali yang tidak sama besar, serta simpul pangkal untuk memulai ikatan pada tongkat. Ikatan yang paling sering dipakai adalah ikatan palang untuk dua tongkat tegak lurus, ikatan silang untuk dua tongkat bersilangan, ikatan canggah untuk menyambung dua tongkat secara lurus, dan ikatan kaki tiga untuk menggabungkan tiga tongkat menjadi tripod.

Cara membuat setiap simpul dan ikatan itu dibahas tuntas dalam artikel lain, Tali-Temali Pramuka: Simpul dan Ikatan Lengkap dengan Fungsinya. Di sini cukup pegang prinsipnya: kenali nama dan fungsi masing-masing, lalu latih sampai tangan hafal sebelum membangun struktur besar.

Alat dan bahan yang perlu disiapkan

Proyek pionering tidak membutuhkan alat yang rumit; siapkan bahan berikut sebelum latihan dimulai.

• Tongkat atau bambu yang lurus, kering, dan tidak retak, umumnya 2 sampai 4 meter untuk proyek pemula.
• Tali pramuka secukupnya, dalam beberapa potong sepanjang 3 sampai 5 meter.
• Pisau kecil untuk memotong ujung tali, dipakai dengan pengawasan pembina.
• Sarung tangan kerja untuk melindungi tangan saat menarik tali.
• Meteran sederhana, serta kertas dan pensil untuk sketsa rencana.

Periksa semua bahan sebelum mulai: tongkat retak atau tali yang sudah lapuk dan berjumbai sebaiknya tidak dipakai untuk struktur penahan beban. Selesai latihan, simpan tali kering dan tergulung rapi Merawat Tenda Sepulang Kemah (https://www.pramuka.net/bacaan/merawat-tenda-sepulang-kemah).

Contoh proyek pertama: menara kaki tiga dan jembatan sederhana

Untuk proyek pertama, pilih yang kecil dan aman. Menara kaki tiga adalah pilihan yang baik karena hanya memakai satu jenis ikatan utama.

Untuk menara kaki tiga, rebahkan tiga tongkat sejajar, ikat ketiganya dengan ikatan kaki tiga sekitar satu meter dari ujung atas, lalu dirikan perlahan dan buka kakinya membentuk segitiga. Pasang tongkat penguat mendatar di antara ketiga kaki dengan ikatan palang, lalu uji dengan goyangan pelan sebelum dipakai.

Proyek kedua adalah jembatan tali sederhana. Buat dua tripod di kedua sisi parit atau area yang ditandai, bentangkan tali pegangan setinggi pinggang dan tali pijakan di bawahnya, lalu pasang papan atau tongkat pendek sebagai pijakan dengan jarak teratur. Lakukan latihan ini di atas tanah datar atau parit dangkal, bukan di atas sungai berarus deras atau jurang yang sebenarnya.

Dua proyek ini sudah cukup untuk melatih hampir semua dasar: mengikat, mengencangkan, menguji, dan bekerja sebagai regu. Kalau keduanya sudah kokoh, regu bisa naik tingkat ke gapura perkemahan atau tiang bendera.

Keselamatan dalam berlatih pionering

Keselamatan selalu nomor satu dalam pionering: tidak ada proyek yang layak jika membahayakan pembuatnya. Pegang beberapa aturan dasar berikut ini.

• Latihan selalu di bawah pengawasan pembina, terutama saat mendirikan struktur yang tinggi.
• Uji setiap struktur dengan beban bertahap dan goyangan pelan sebelum dipakai.
• Jangan memanjat atau berdiri di atas struktur yang belum diuji, dan jangan menambah beban melebihi rencana.
• Jauhkan area kerja dari jalan lalu-lalang, dan jangan ada anggota yang berdiri di bawah tongkat yang sedang diangkat.
• Siapkan kotak P3K di dekat lokasi latihan, dan pastikan ada anggota yang memahami pertolongan pertama Pertolongan Pertama: Skill Pramuka yang Wajib Dikuasai (https://www.pramuka.net/artikel/pertolongan-pertama-skill-pramuka).

Prinsip ini sejalan dengan manajemen risiko kegiatan alam terbuka Enam Langkah Penerapan Manajemen Risiko Alam Terbuka (https://www.pramuka.net/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka): kenali bahayanya, siapkan pencegahannya, dan jangan memaksakan proyek yang melebihi kemampuan regu.

Cara memulai latihan di regu

Mulailah dari yang paling kecil. Pada pertemuan pertama, cukup latih dua atau tiga simpul dan satu ikatan sampai semua anggota bisa membuatnya tanpa contoh. Pada pertemuan berikutnya, buat satu proyek kecil bersama, misalnya rak peralatan kemah, sebelum mencoba menara atau jembatan.

Bagi peran dengan jelas: ada yang membaca sketsa, mengikat, menahan tongkat, dan memeriksa kekencangan setiap ikatan. Pembagian peran membuat pekerjaan lebih cepat dan lebih aman Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu). Masukkan pionering ke jadwal latihan rutin regu agar keterampilan ini tidak hanya muncul menjelang lomba Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang).

Pionering pramuka pada akhirnya bukan tentang bangunan yang paling tinggi atau paling rumit, melainkan tentang regu yang bisa merencanakan, bekerja sama, dan membangun sesuatu yang berguna dari bahan sederhana dengan aman. Mulailah dari satu simpul, satu ikatan, dan satu proyek kecil.', 880, NULL, '["pionering pramuka", "tali temali", "simpul pramuka", "ikatan pramuka", "kemah pramuka", "keterampilan pramuka"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'pionering-pramuka');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-4f59418f-8108-457c-b537-74e5afe4fd2b', 'kontribusi-penegak-bantara-pengertian-syarat-dan-tugasnya-4f59418f-8108-457c-b537-74e5afe4fd2b', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Penegak Bantara: Pengertian, Syarat, dan Tugasnya', 'c2', 'Penegak Bantara adalah tingkatan SKU pertama bagi Pramuka Penegak. Simak pengertian, 23 syarat SKU Bantara, dan tugasnya setelah dilantik di sini.', 'Penegak Bantara adalah tingkatan pertama Syarat-syarat Kecakapan Umum (SKU) dalam golongan Pramuka Penegak, sebelum Penegak Laksana. Anggota yang belum menyelesaikan SKU Penegak Bantara belum dianggap sebagai Pramuka Penegak, melainkan masih disebut Tamu Ambalan atau Tamu Penegak. Jadi, Bantara adalah jenjang awal yang membuktikan seorang Penegak sudah menguasai bekal dasar kepramukaan, sikap, dan keterampilan yang dituntut dari golongannya.

Golongan Penegak adalah golongan Pramuka untuk peserta didik berusia 16 sampai 20 tahun, umumnya siswa SMA, SMK, MA, atau mahasiswa awal. Satuannya disebut Ambalan Penegak, kelompok kerjanya disebut Sangga. Bantara bukan sekadar lencana di pundak, melainkan penanda bahwa anggota sudah siap berlatih lebih mandiri, dari, oleh, dan untuk Penegak, dengan bimbingan pembina.

Kata Bantara berasal dari bahasa Sanskerta yang berarti pengawal atau ajudan. Makna kiasannya, Penegak Bantara mengawal tegaknya Pancasila, Tri Satya, dan Dasa Darma, serta mengawal pembangunan di lingkungannya. Perlu diluruskan, Bantara bukan singkatan dari Bantuan Tenaga Rakyat, meski ungkapan itu sering beredar.

Sebelum menjadi Bantara, seorang anggota melewati dua tahap. Pertama, Tamu Ambalan, yaitu anggota Penggalang yang pindah ke Ambalan karena usianya, atau pemuda berusia 16 sampai 20 tahun yang baru bergabung. Kedua, Calon Penegak, yaitu Tamu Ambalan yang dengan sukarela menyatakan sanggup menaati peraturan dan adat Ambalan, lalu diterima seluruh anggota Ambalan. Calon Penegak wajib mengikuti kegiatan Ambalannya dan menyelesaikan SKU tingkat Bantara, dengan didampingi dua orang Penegak Bantara atau Penegak Laksana.

Setelah seluruh SKU Bantara terpenuhi dan adat Ambalan ditaati, Calon Penegak dilantik menjadi Penegak Bantara dalam upacara pelantikan. Di sana ia mengucapkan Tri Satya dengan sukarela dan berhak memakai TKU Bantara di pundak. Lebih lanjut tentang jenjang kecakapan ini, baca artikel SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka), dan tentang janji yang diucapkan, baca artikel Tri Satya dan Dwi Satya Pramuka (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka).

Syarat menjadi Penegak Bantara adalah menyelesaikan seluruh SKU Penegak Bantara menurut ketentuan yang berlaku, yaitu SK Kwarnas Nomor 198 Tahun 2011 tentang Syarat Kecakapan Umum Pramuka Penegak, dengan panduan penyelesaiannya dalam SK Kwarnas Nomor 199 Tahun 2011. SKU Bantara terdiri atas 23 butir, yang dikelompokkan dalam lima ranah: spiritual, emosional, sosial, intelektual, dan fisik. Berikut garis besarnya.

Pada ranah spiritual, syaratnya disesuaikan dengan agama masing-masing. Bagi yang beragama Islam, antara lain dapat menjelaskan makna Rukun Iman dan Rukun Islam, makna salat berjamaah dan dapat mendirikan salat sunah secara individu, makna berpuasa beserta macam-macam puasa, tata cara merawat jenazah, membaca doa ijab kabul zakat, serta menghafal minimal sebuah hadis dan menjelaskannya.

Pada ranah emosional, calon Bantara harus berani menyampaikan kritik dan saran yang membangun dengan sopan dan santun, dapat mengikuti jalannya diskusi dengan baik, serta dapat hidup bersama antarumat beragama dengan saling menghormati dan toleransi dalam bakti.

Pada ranah sosial, ada beberapa syarat yang mudah diukur. Calon Bantara mengikuti pertemuan Ambalan sekurang-kurangnya 2 kali setiap bulan, setia membayar iuran kepada Gugus Depan dengan uang dari usaha sendiri, dapat berbahasa Indonesia dengan baik dan benar, telah membantu mengelola kegiatan di Ambalan, telah ikut aktif kerja bakti di masyarakat minimal 2 kali, serta dapat menampilkan kesenian daerah di depan umum minimal satu kali.

Pada ranah intelektual, calon Bantara harus mengenal, mengerti, dan memahami isi AD dan ART Gerakan Pramuka, dapat menjelaskan sejarah Kepramukaan Indonesia dan dunia, dapat menggunakan jam, kompas, tanda jejak, dan tanda-tanda alam dalam pengembaraan, dapat menjelaskan pengamalan Pancasila sehari-hari, dapat menjelaskan tentang ASEAN dan PBB, dapat menjelaskan kewirausahaan, dapat mendaur ulang barang bekas menjadi barang bermanfaat, serta dapat menerapkan tali temali dan pionering dalam kehidupan sehari-hari. Latihan simpul dan ikatan bisa dipelajari lewat artikel Pionering Pramuka (https://www.pramuka.net/bacaan/pionering-pramuka).

Pada ranah fisik, calon Bantara harus selalu berolahraga, mampu melakukan renang gaya bebas dan menguasai satu cabang olahraga tim, dapat menjelaskan perkembangan fisik laki-laki dan perempuan, dapat memimpin baris-berbaris dan menjelaskan peraturannya kepada anggota sangganya, dapat menyebutkan beberapa penyakit infeksi, degeneratif, dan penyakit akibat perilaku tidak sehat, serta ikut serta dalam perkemahan selama 3 hari berturut-turut.

Daftar di atas adalah ringkasan; setiap butir SKU memiliki indikator pencapaian, dan pembina mengujinya satu per satu sebelum memberi paraf pada buku SKU. Kerjakan butir demi butir dalam latihan rutin, catat buktinya, dan mintalah pembina menguji saat sudah siap.

Lalu apa tugas seorang Penegak Bantara setelah dilantik? Pertama, tetap melanjutkan latihan dan kegiatan Ambalan untuk membentuk kepribadian yang kuat dan membaktikan diri kepada masyarakat. Kedua, menyelesaikan SKU Penegak Laksana agar dapat dilantik sebagai Penegak Laksana. Ketiga, menempuh Syarat Kecakapan Khusus (SKK) sesuai minat dan bakatnya sehingga memperoleh Tanda Kecakapan Khusus (TKK).

Di luar tiga hal itu, seorang Bantara diharapkan menjaga nama baik pribadi dan Ambalannya, percaya diri, menghargai orang lain, mengembangkan kreasi positif, berani berpendapat dan tahan menerima kritik, bertanggung jawab atas tugas yang dipercayakan, berbakti kepada masyarakat, bangsa, dan negara, serta mengembangkan takwa dan kepemimpinannya. Singkatnya, Bantara adalah Penegak yang sudah terbukti bisa diandalkan, dan karena itu mulai diberi kepercayaan lebih besar, termasuk mendampingi Calon Penegak yang baru masuk Ambalan.

Bagi pembina, Bantara adalah patokan awal yang jelas: anggota yang sudah Bantara terbukti memahami AD dan ART, terbiasa berdiskusi dan bekerja dalam Sangga, sudah pernah berkemah tiga hari, dan sudah membuktikan kepeduliannya lewat kerja bakti. Bagi anggota sendiri, Bantara adalah bukti pertama bahwa ia sungguh-sungguh menegakkan Tri Satya dan Dasa Darma, bukan hanya menghafalnya. Penjelasan lengkap tentang isi Dasa Darma dapat dibaca di artikel Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka).

Jadi, Penegak Bantara bukan garis finis, melainkan pintu masuk: berakhirnya masa Tamu dan Calon Penegak, dan dimulainya tanggung jawab yang lebih nyata sebagai anggota Ambalan. Mulailah dari yang paling dekat: hadir di pertemuan Ambalan, bayar iuran dari usaha sendiri, dan selesaikan satu butir SKU setiap pekan.', 900, NULL, '["penegak bantara", "SKU Penegak", "pramuka penegak", "TKU Bantara", "ambalan penegak"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'penegak-bantara-pramuka');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-fdc0848f-d20b-45c6-bda2-ae586b2e6a7b', 'kontribusi-tri-satya-dan-dwi-satya-pramuka-bunyi-makna-dan-fdc0848f-d20b-45c6-bda2-ae586b2e6a7b', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Tri Satya dan Dwi Satya Pramuka: Bunyi, Makna, dan Cara Mengamalkan', 'c2', 'Bunyi resmi Tri Satya dan Dwi Satya Pramuka, makna tiap butirnya, dan cara mengamalkannya dalam latihan serta kehidupan sehari-hari, dari Siaga sampai Pandega.', 'Tri satya dan dwi satya adalah janji yang diucapkan setiap anggota Gerakan Pramuka saat dilantik. Keduanya bukan sekadar hafalan untuk upacara, melainkan kode kehormatan yang menjadi patokan sikap anggota Pramuka di latihan, di sekolah, di rumah, dan di masyarakat. Artikel ini memuat bunyi resminya, makna tiap butir, dan cara mengamalkannya secara praktis.

Satya berarti janji, sedangkan darma berarti ketentuan moral. Keduanya menyatu sebagai Kode Kehormatan Pramuka, satu unsur Metode Kepramukaan dan alat pelaksanaan Prinsip Dasar Kepramukaan. Isi janji disesuaikan dengan golongan usia dan perkembangan anggota: Siaga mengucapkan Dwi Satya, sedangkan Penggalang, Penegak, Pandega, dan anggota dewasa mengucapkan Tri Satya. Pasangan moralnya pun berbeda: Siaga memegang Dwi Darma, sedangkan golongan lain memegang Dasa Darma. Sejarah Gerakan Pramuka Indonesia (https://www.pramuka.net/artikel/sejarah-gerakan-pramuka-indonesia) menjelaskan latar organisasi tempat janji ini hidup.

Bunyi Dwi Satya untuk Pramuka Siaga adalah sebagai berikut.

Demi kehormatanku aku berjanji akan bersungguh-sungguh:

• Menjalankan kewajibanku terhadap Tuhan, Negara Kesatuan Republik Indonesia dan mengikuti tatakrama keluarga.
• Setiap hari berbuat kebajikan.

Dwi Satya hanya punya dua butir karena disesuaikan dengan anak usia Siaga, yaitu 7 sampai 10 tahun. Butir pertama merangkum tiga kewajiban sekaligus: beribadah dan bertakwa kepada Tuhan sesuai agama masing-masing, mencintai tanah air dan menaati aturan sebagai warga negara, serta bersikap sopan dan patuh di dalam keluarga. Butir kedua melatih kebiasaan baik yang kecil tetapi setiap hari, misalnya membantu orang tua, berbagi dengan teman, dan berkata jujur. Dalam beberapa edisi AD/ART lama, butir ini tertulis "menurut aturan keluarga" dan "setiap hari berbuat kebaikan", yang maknanya sama dengan rumusan di atas.

Pasangan Dwi Satya adalah Dwi Darma, yang bunyinya: Siaga berbakti kepada ayah bundanya. Siaga berani dan tidak putus asa. Dua kalimat pendek ini menjadi ukuran sikap Siaga sehari-hari: hormat dan membantu orang tua, serta berani mencoba dan tidak mudah menyerah ketika gagal.

Bunyi Tri Satya untuk Pramuka Penggalang adalah sebagai berikut.

Demi kehormatanku aku berjanji akan bersungguh-sungguh:

• Menjalankan kewajibanku terhadap Tuhan, Negara Kesatuan Republik Indonesia dan mengamalkan Pancasila.
• Menolong sesama hidup dan mempersiapkan diri membangun masyarakat.
• Menepati Dasadarma.

Untuk Pramuka Penegak, Pramuka Pandega, dan anggota dewasa, bunyi Tri Satya sama, kecuali butir kedua yang berbunyi: Menolong sesama hidup dan ikut serta membangun masyarakat. Perbedaannya disengaja: Penggalang masih tahap mempersiapkan diri, sedangkan Penegak dan Pandega sudah diharapkan terjun langsung membangun masyarakat.

Makna tiap butir Tri Satya dapat diuraikan sebagai berikut.

Butir pertama menegaskan tiga kewajiban yang tidak bisa dipisah: bertakwa kepada Tuhan Yang Maha Esa, setia kepada Negara Kesatuan Republik Indonesia, dan mengamalkan Pancasila dalam perbuatan nyata, bukan hanya dihafal. Bagi Penggalang, mengamalkan Pancasila antara lain berarti menghormati teman yang berbeda agama dan suku, bermusyawarah sebelum memutuskan, serta bersikap adil dalam regu. Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu) memberi contoh konkret bagaimana sikap ini dipraktikkan di dalam regu.

Butir kedua menegaskan bahwa Pramuka tidak hidup untuk dirinya sendiri. Menolong sesama hidup mencakup manusia, hewan, dan tumbuhan, sehingga menjaga lingkungan termasuk bagian dari janji ini. Bakti sosial yang tepat sasaran (https://www.pramuka.net/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima) dan aksi lingkungan Pramuka (https://www.pramuka.net/bacaan/aksi-lingkungan-pramuka) adalah dua wujud nyata butir kedua di luar latihan rutin.

Butir ketiga, menepati Dasadarma, berarti memegang sepuluh ketentuan moral Pramuka sebagai pedoman perilaku. Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka) membahas kesepuluhnya secara lengkap, dan bunyinya adalah sebagai berikut.

• Takwa kepada Tuhan Yang Maha Esa
• Cinta alam dan kasih sayang sesama manusia
• Patriot yang sopan dan kesatria
• Patuh dan suka bermusyawarah
• Rela menolong dan tabah
• Rajin, terampil dan gembira
• Hemat, cermat dan bersahaja
• Disiplin, berani dan setia
• Bertanggung jawab dan dapat dipercaya
• Suci dalam pikiran, perkataan dan perbuatan

Cara mengamalkan Tri Satya dan Dwi Satya dalam latihan dan kehidupan sehari-hari bisa dimulai dari hal-hal kecil yang terukur.

• Di upacara dan latihan rutin, ucapkan janji dengan sikap hormat dan pahami artinya, jangan hanya mengikuti suara teman. Pembina dapat menanyakan satu butir setiap minggu dan meminta anggota memberi contohnya.
• Di dalam regu, jadikan janji sebagai kesepakatan kerja: pembagian tugas yang adil, menolong anggota yang kesulitan, dan bermusyawarah sebelum memutuskan. Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang) membantu pembina menyisipkan pengamalan janji ke dalam setiap pertemuan.
• Di rumah, wujudkan Dwi Satya dan Tri Satya dengan membantu orang tua tanpa disuruh, menjaga sopan santun kepada keluarga, dan beribadah dengan tertib.
• Di sekolah dan masyarakat, terapkan butir kedua dengan menolong teman, menjaga kebersihan lingkungan, dan mengikuti kegiatan bakti masyarakat. SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka) memuat syarat kecakapan yang berkaitan langsung dengan pengamalan janji ini, termasuk bagi Penegak Bantara (https://www.pramuka.net/bacaan/penegak-bantara-pramuka).
• Catat satu kebaikan setiap hari selama seminggu, lalu ceritakan di depan regu. Cara sederhana ini membuat janji yang abstrak menjadi kebiasaan yang terlihat.

Tri Satya dan Dwi Satya tidak selesai diucapkan saat pelantikan. Janji itu diuji setiap hari: ketika anggota memilih jujur padahal bisa berbohong, menolong padahal sedang sibuk, dan disiplin padahal tidak ada yang mengawasi. Pembina yang ingin anggotanya hafal janji ini tidak cukup menyuruh menghafal, tetapi memberi kesempatan mengamalkannya, satu butir dalam satu kegiatan, sampai janji itu menjadi watak.', 789, NULL, '["Tri Satya", "Dwi Satya", "kode kehormatan pramuka", "Dasa Darma", "Dwi Darma", "Pramuka Siaga", "Pramuka Penggalang", "Pramuka Penegak"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'tri-satya-dan-dwi-satya-pramuka');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-07644a82-7ea8-4c41-97c0-73580a30e803', 'kontribusi-makna-lambang-tunas-kelapa-pramuka-07644a82-7ea8-4c41-97c0-73580a30e803', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Makna Lambang Tunas Kelapa Pramuka', 'c2', 'Makna lambang tunas kelapa Pramuka unsur demi unsur sesuai SK Kwarnas No. 06/KN/72: cikal bakal, ketahanan, adaptasi, cita-cita, landasan, dan kebermanfaatan.', 'Lambang Gerakan Pramuka adalah siluet tunas kelapa: bayangan tunas kelapa yang sedang tumbuh. Bentuknya sederhana, mudah dikenali, mudah digambar, dan mudah diingat anggota dari Siaga sampai Pandega.

Banyak anggota hafal bentuknya, tetapi belum tentu hafal maknanya. Padahal lambang ini bukan sekadar hiasan seragam, melainkan ringkasan cita-cita Gerakan Pramuka tentang manusia seperti apa yang hendak dibentuk lewat latihan. Pembina perlu bisa menjelaskannya dengan benar, bukan sekadar kira-kira.

Penjabaran resmi lambang ini ditetapkan dalam Keputusan Kwartir Nasional (SK Kwarnas) No. 06/KN/72 tentang Lambang Gerakan Pramuka. Lampirannya menguraikan enam arti kiasan tunas kelapa, dan keenam kiasan inilah patokan artikel ini.

Sejarah singkat lambang tunas kelapa

Lambang tunas kelapa diciptakan oleh Soenardjo Atmodipoerwo, seorang pegawai tinggi Departemen Pertanian yang juga tokoh Pramuka. Lambang ini pertama kali dipergunakan pada 14 Agustus 1961, ketika Presiden Soekarno menganugerahkan Panji Gerakan Pendidikan Kepanduan Nasional Indonesia kepada Gerakan Pramuka melalui Keputusan Presiden Republik Indonesia Nomor 448 Tahun 1961. Tanggal itu kemudian diperingati setiap tahun sebagai Hari Pramuka. Sejarah lengkap berdirinya Gerakan Pramuka bisa dibaca di Sejarah Gerakan Pramuka Indonesia (https://www.pramuka.net/artikel/sejarah-gerakan-pramuka-indonesia).

Enam arti kiasan tunas kelapa menurut SK Kwarnas No. 06/KN/72

Pertama, buah nyiur dalam keadaan tumbuh dinamakan cikal. Istilah cikal bakal di Indonesia berarti penduduk asli yang pertama, yang menurunkan generasi baru. Kiasan ini menegaskan bahwa tiap Pramuka merupakan inti bagi kelangsungan hidup bangsa Indonesia, yaitu tunas penerus bangsa.

Kedua, buah nyiur dapat bertahan lama dalam keadaan yang bagaimanapun juga. Kiasan ini menggambarkan setiap Pramuka sebagai orang yang rohani dan jasmaninya sehat, kuat dan ulet, serta besar tekadnya dalam menghadapi segala tantangan hidup dan dalam menempuh segala ujian dan kesukaran untuk mengabdi kepada tanah air dan bangsa Indonesia. Ketahanan di sini bukan sekadar kuat fisik, melainkan juga kuat mental.

Ketiga, nyiur dapat tumbuh di mana saja, yang membuktikan besarnya daya upaya dalam menyesuaikan diri dengan keadaan sekelilingnya. Kiasan ini berarti tiap Pramuka dapat menyesuaikan diri dalam masyarakat di mana ia berada dan dalam keadaan yang bagaimanapun juga.

Keempat, nyiur bertumbuh menjulang lurus ke atas dan merupakan salah satu pohon yang tertinggi di Indonesia. Kiasan ini berarti tiap Pramuka mempunyai cita-cita yang tinggi dan lurus, yakni yang mulia dan jujur, dan ia tetap tegak tidak mudah diombang-ambingkan oleh sesuatu.

Kelima, akar nyiur bertumbuh kuat dan erat di dalam tanah. Kiasan ini melambangkan bahwa tekad dan keyakinan tiap Pramuka mempunyai dan berpegang kepada dasar-dasar dan landasan-landasan yang baik, benar, kuat dan nyata, yakni tekad dan keyakinan yang dipakai olehnya untuk memperkuat diri guna mencapai cita-citanya.

Keenam, nyiur adalah pohon yang serbaguna, dari ujung hingga akarnya. Kiasan ini berarti tiap Pramuka adalah manusia yang berguna dan membaktikan diri dan kegunaannya kepada kepentingan tanah air, bangsa dan Negara Kesatuan Republik Indonesia serta kepada umat manusia. Hampir semua bagian kelapa bisa dimanfaatkan, dan begitulah seharusnya anggota Pramuka: memberi manfaat, bukan hanya menerima.

Cara mengingat enam kiasan ini

Enam kiasan di atas mudah dihafal kalau diringkas menjadi kata kunci berikut. Pembina bisa memakainya sebagai bahan tanya jawab singkat di awal latihan.

• Cikal bakal: Pramuka adalah tunas penerus bangsa.
• Tahan lama: Pramuka sehat jasmani dan rohani, kuat, ulet, dan bertekad besar.
• Tumbuh di mana saja: Pramuka mampu menyesuaikan diri di masyarakat mana pun.
• Menjulang lurus: Pramuka bercita-cita tinggi, mulia, dan jujur, serta tidak mudah goyah.
• Akar kuat: Pramuka berpegang pada dasar dan landasan yang baik, benar, kuat, dan nyata.
• Serbaguna: Pramuka berguna dan membaktikan diri bagi tanah air, bangsa, negara, dan umat manusia.

Cara memakai lambang sebagai alat pendidikan

Lambang tunas kelapa ditetapkan sebagai alat pendidikan: sifat-sifat yang terkandung dalam arti kiasannya diharapkan tumbuh pada setiap anggota. Karena itu, jangan berhenti pada hafalan. Kaitkan setiap kiasan dengan perilaku yang bisa diamati di latihan. Kiasan cikal bakal bisa dikaitkan dengan tanggung jawab anggota regu terhadap regunya sendiri, seperti dijelaskan dalam Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu). Kiasan tahan lama dan akar kuat bisa dilatih lewat kegiatan yang menuntut ketekunan, misalnya menyusun Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang) dan menjalankannya secara konsisten. Kiasan tumbuh di mana saja teruji saat anggota harus bekerja sama dengan orang baru, misalnya dalam kegiatan perkemahan seperti yang direncanakan dalam Rundown Persami Pramuka (https://www.pramuka.net/bacaan/rundown-persami-pramuka). Kiasan serbaguna paling nyata ketika anggota memberi manfaat langsung bagi lingkungan, misalnya lewat kegiatan bakti sosial yang direncanakan dengan tepat sasaran, seperti dibahas dalam Bakti Sosial Tepat Sasaran: Menentukan Penerima (https://www.pramuka.net/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima).

Landasan nilai yang menjadi akar itu sendiri dirumuskan dalam kode kehormatan Gerakan Pramuka: baca Tri Satya dan Dwi Satya Pramuka (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka) dan Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka). Struktur tempat nilai-nilai itu dilatih, dari gugus depan sampai kwartir, dijelaskan dalam Gugus Depan dan Kwartir (https://www.pramuka.net/bacaan/gugus-depan-dan-kwartir).

Hal yang sering disalahpahami tentang lambang tunas kelapa

Ada tiga kesalahpahaman yang sering muncul dan perlu diluruskan oleh pembina. Pertama, lambang ini bukan gambar pohon kelapa utuh, melainkan siluet tunas kelapa yang sedang tumbuh. Kedua, makna lambang tidak ditentukan oleh jumlah daun atau lekukan pada gambar; yang resmi adalah enam arti kiasan dari SK Kwarnas No. 06/KN/72. Ketiga, lambang ini bukan sekadar identitas organisasi, melainkan alat pendidikan. Memakai lambang tanpa memahami maknanya sama dengan memakai seragam tanpa memahami janji yang menyertainya.

Penutup

Makna lambang tunas kelapa Pramuka bisa diringkas dalam satu kalimat: Pramuka adalah tunas penerus bangsa yang kuat, ulet, mudah menyesuaikan diri, bercita-cita tinggi dan lurus, berpegang pada landasan yang benar, dan berguna bagi sesama. Kalau anggota sudah bisa menjelaskan keenamnya dan menunjuk contoh nyata dari perilakunya sendiri, lambang itu sudah menjalankan fungsinya.', 875, NULL, '["lambang pramuka", "tunas kelapa", "makna lambang pramuka", "SK Kwarnas 06/KN/72", "cikal bakal", "kode kehormatan pramuka"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'makna-lambang-tunas-kelapa');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-d177f30d-df91-4915-ba68-09c15a3e9ded', 'kontribusi-sku-dan-tku-pramuka-syarat-kecakapan-umum-dan-ti-d177f30d-df91-4915-ba68-09c15a3e9ded', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'SKU dan TKU Pramuka: Syarat Kecakapan Umum dan Tingkatan', 'c2', 'SKU dan TKU Pramuka adalah syarat dan tanda kecakapan umum tiap golongan. Kenali tingkatan Siaga, Penggalang, Penegak, dan Pandega serta cara menempuhnya.', 'Dua singkatan ini hampir selalu muncul bersamaan: SKU dan TKU. Keduanya memang satu paket. SKU adalah syaratnya, TKU adalah tandanya. Artikel ini menjelaskan keduanya dalam satu tempat, supaya kakak tidak perlu membuka dua artikel yang isinya tumpang tindih.

Apa itu SKU dan apa itu TKU

SKU adalah singkatan dari Syarat Kecakapan Umum, yaitu kurikulum pendidikan kepramukaan yang wajib dipenuhi setiap peserta didik untuk memperoleh Tanda Kecakapan Umum (TKU). SKU adalah daftar kecakapan yang harus dikuasai, sedangkan TKU adalah tanda yang menunjukkan bahwa kecakapan itu sudah dikuasai sesuai golongan usianya.

SKU berfungsi sebagai alat pendidikan: dorongan bagi anggota Pramuka untuk memperoleh kecakapan yang berguna dan memenuhi persyaratan sebagai anggota Gerakan Pramuka. Karena itu SKU bukan sekadar daftar hafalan; setiap butirnya diuji lewat kegiatan nyata, yaitu berlatih, mempraktikkan, dan menunjukkan sikap sehari-hari.

TKU adalah singkatan dari Tanda Kecakapan Umum. TKU diperoleh setelah anggota lulus ujian SKU pada tingkat tertentu, dan ujian itu dilakukan secara perorangan. Jadi satu TKU selalu mewakili satu tingkat yang sudah benar-benar ditempuh, bukan diberikan berkelompok.

Ketentuan tentang SKU diatur dalam Keputusan Kwarnas No. 198 Tahun 2011 tentang Petunjuk Penyelenggaraan Syarat Kecakapan Umum, beserta Panduan Penyelesaian SKU dalam Keputusan Kwarnas No. 199 Tahun 2011. Bentuk, tingkatan, dan pemakaian TKU diatur dalam Keputusan Kwarnas No. 058 Tahun 1982. Pembina yang ingin memeriksa butir demi butir sebaiknya merujuk langsung pada dokumen itu dan buku panduan yang berlaku di gudepnya.

Tingkatan SKU dan TKU di setiap golongan

SKU dan TKU disusun menurut pembagian golongan usia peserta didik. Rentang usianya mengikuti UU No. 12 Tahun 2010: Siaga 7 sampai 10 tahun, Penggalang 11 sampai 15 tahun, Penegak 16 sampai 20 tahun, dan Pandega 21 sampai 25 tahun. Setiap golongan punya nama tingkatan sendiri, dan tingkatan itu ditempuh berurutan dari yang paling awal.

Siaga: tiga tingkatan, yaitu Siaga Mula, Siaga Bantu, dan Siaga Tata. Materinya sangat dasar dan dijalani dengan bimbingan penuh dari pembina. TKU Siaga berbentuk jajar genjang miring berwarna dasar hijau dengan gambar bunga kelapa berwarna putih, dikenakan di lengan baju sebelah kiri: satu susun untuk Mula, dua susun untuk Bantu, dan tiga susun untuk Tata.

Penggalang: tiga tingkatan, yaitu Penggalang Ramu, Penggalang Rakit, dan Penggalang Terap. Di golongan ini latihan mulai banyak dilakukan dalam sistem regu. TKU Penggalang berwarna dasar merah dengan gambar bunga kelapa bertangkai tiga berwarna putih, juga dikenakan di lengan baju sebelah kiri: satu susun untuk Ramu, dua susun untuk Rakit, dan tiga susun untuk Terap. Supaya butir SKU bisa dicicil dari minggu ke minggu, kakak bisa membaca artikel tentang Administrasi Regu Penggalang (https://www.pramuka.net/bacaan/administrasi-regu-penggalang) dan Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang).

Penegak: dua tingkatan, yaitu Penegak Bantara dan Penegak Laksana. Tekanannya pada kemandirian, kepemimpinan, dan pengabdian kepada masyarakat. TKU Penegak berbentuk trapesium dengan gambar bintang dan sepasang tunas kelapa, dikenakan di pundak kiri dan kanan, dengan tulisan BANTARA atau LAKSANA di bawah gambar sesuai tingkatnya. Pembahasan khusus tentang tingkat pertama Penegak ada di artikel Penegak Bantara (https://www.pramuka.net/bacaan/penegak-bantara-pramuka).

Pandega: hanya satu tingkatan, yaitu Pandega, dengan penekanan pada karya, keahlian, dan pengabdian masyarakat. Bentuk TKU Pandega sama dengan TKU Penegak, yaitu trapesium yang dikenakan di pundak, dengan tulisan PANDEGA di bawah lambang.

Cara menempuh SKU sampai memakai TKU

Alurnya sama di semua golongan, hanya isi dan bobot materinya yang berbeda. Pertama, anggota mengetahui tingkat yang sedang ditempuhnya dan butir-butir SKU pada tingkat itu, lalu pembina membantu memetakan butir mana yang sudah dikuasai dan mana yang masih perlu dilatih. Buku saku regu bisa membantu anggota mencatat kemajuan ini, seperti dijelaskan dalam artikel Buku Saku Regu (https://www.pramuka.net/bacaan/buku-saku-regu).

Kedua, anggota berlatih dan mempraktikkan setiap butir dalam kegiatan nyata, bukan hanya menghafal. Sebagian butir berkaitan dengan pengamalan Tri Satya dan Dasa Darma, sebagian berkaitan dengan keterampilan lapangan seperti pionering dan pertolongan pertama. Penjelasan tentang janji dan kode kehormatan itu ada di artikel Tri Satya dan Dwi Satya (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka) serta Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka).

Ketiga, setelah siap, anggota mengikuti ujian SKU secara perorangan di hadapan pembina atau penguji yang ditunjuk. Ujian bisa berbentuk tanya jawab, peragaan, maupun penugasan praktik, tergantung butirnya. Keempat, bila dinyatakan lulus, anggota dilantik dan berhak memakai TKU sesuai tingkatannya pada seragam. TKU yang sudah diperoleh tetap dipakai sambil menempuh tingkat berikutnya, sehingga kemajuan anggota langsung terlihat dari seragamnya.

Beberapa hal praktis yang perlu dijaga pembina selama proses ini.

• Jangan melompati tingkat. Tingkatan disusun berjenjang supaya kecakapan dasar benar-benar dikuasai sebelum masuk ke materi yang lebih berat.
• Jangan menilai dari hafalan saja. Butir yang sudah dihafal tetapi belum pernah dipraktikkan sebaiknya belum dinyatakan lulus.
• Catat kemajuan tiap anggota dan selaraskan dengan program latihan gudep. Butir SKU yang dikerjakan lewat kegiatan regu dan latihan mingguan akan selesai lebih cepat daripada yang hanya dikejar menjelang ujian.

SKU, TKU, dan langkah berikutnya

SKU dan TKU adalah kecakapan umum, artinya berlaku untuk semua anggota pada golongannya. Di samping itu ada kecakapan khusus, yaitu SKK (Syarat Kecakapan Khusus) dan TKK (Tanda Kecakapan Khusus), yang dipilih anggota sesuai bakat dan minatnya di bidang tertentu. SKU dan TKU adalah fondasinya; SKK dan TKK adalah pengembangannya.

Setelah mencapai tingkat tertinggi di golongannya, anggota dapat melanjutkan ke Pramuka Garuda, tanda kecakapan tertinggi bagi peserta didik. Salah satu syaratnya adalah telah menyelesaikan SKU pada tingkat tertinggi, ditambah sejumlah TKK dan persyaratan lain yang diatur dalam petunjuk penyelenggaraan Pramuka Garuda.

Bagi pembina, SKU dan TKU adalah alat ukur kemajuan anggota yang jujur. Bila banyak anggota tertahan di satu tingkat, biasanya bukan kemampuan anggotanya yang kurang, melainkan program latihan yang belum memberi cukup kesempatan mempraktikkan butir-butirnya. Perbaiki programnya, dan TKU akan mengikuti dengan sendirinya.', 899, NULL, '["sku pramuka", "tku pramuka", "syarat kecakapan umum", "tanda kecakapan umum", "tingkatan pramuka", "siaga", "penggalang", "penegak", "pandega"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'sku-dan-tku-pramuka');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-d830af7a-c95d-4da2-afff-9fe64c4bf723', 'kontribusi-administrasi-regu-penggalang-buku-dan-dokumen-wa-d830af7a-c95d-4da2-afff-9fe64c4bf723', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Administrasi Regu Penggalang: Buku dan Dokumen Wajib', 'c2', 'Administrasi regu Penggalang tidak harus rumit. Kenali buku regu, daftar hadir, buku log, buku kas, dan inventaris yang wajib dimiliki setiap regu.', 'Regu yang rapi administrasinya biasanya juga rapi latihannya, karena semua hal penting tercatat: siapa saja anggotanya, siapa yang hadir, apa yang sudah dilakukan, berapa uang kas yang tersisa, dan di mana perlengkapan regu disimpan. Administrasi regu Penggalang adalah kumpulan catatan sederhana itu, dan ia menjadi bukti nyata bahwa regu bekerja dengan tertib.

Banyak regu gagal di titik ini bukan karena malas, melainkan karena administrasinya dibuat terlalu rumit sejak awal. Formulir berlapis-lapis dan buku yang tebal membuat administrasi cepat ditinggalkan. Padahal prinsipnya sederhana: catat yang perlu, dengan format yang mudah diisi siapa saja, dan simpan di tempat yang mudah ditemukan.

Apa saja isi administrasi regu Penggalang

Secara umum, administrasi regu mencakup lima kelompok catatan: buku regu, daftar hadir, buku log atau jurnal latihan, buku kas, dan inventaris. Kelimanya saling melengkapi. Buku regu menjawab siapa saja anggota regu, daftar hadir menjawab siapa yang datang, buku log menjawab apa yang sudah dilakukan, buku kas menjawab ke mana uang regu pergi, dan inventaris menjawab barang apa saja yang dimiliki regu.

Sebagai acuan umum, administrasi satuan Pramuka diatur dalam Petunjuk Pelaksanaan Administrasi Satuan Pramuka, SK Kwarnas Nomor 041 Tahun 1995. Bentuk buku dan format di tingkat regu boleh disesuaikan dengan kebutuhan masing-masing gugus depan. Jadi jangan terpaku pada satu format baku: yang penting catatannya lengkap, konsisten, dan bisa dibaca siapa pun yang meneruskan tugas.

Buku regu, identitas dan daftar anggota

Buku regu adalah buku induk regu. Isinya antara lain nama regu, pangkalan dan gugus depan, pasukan, periode kegiatan, nama pemimpin regu dan wakilnya, serta daftar anggota lengkap dengan peran masing-masing. Buku ini dibuat di awal periode kepengurusan, lalu diperbarui setiap kali ada anggota baru, anggota pindah, atau ada pergantian peran.

Agar buku regu benar-benar dipakai, isilah dengan data yang memang dibutuhkan: nama, kelas atau tingkatan, dan kontak yang bisa dihubungi pembina. Pembagian peran di dalam regu juga layak dicatat di sini, supaya setiap anggota tahu tugasnya. Penjelasan tentang peran-peran di dalam regu bisa dibaca di artikel Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu).

Daftar hadir, catatan kehadiran setiap latihan

Daftar hadir adalah dokumen yang paling sering dipakai, karena diisi di setiap latihan. Formatnya sederhana: tanggal latihan, nama anggota, dan kolom hadir, izin, atau alpa, plus kolom tanda tangan atau paraf. Dari daftar hadir inilah pembina bisa melihat pola kehadiran: siapa yang rajin dan siapa yang mulai jarang datang.

Kunci daftar hadir adalah konsistensi. Isi di awal latihan, bukan di akhir ketika semua sudah pulang dan ingatan mulai kabur.

Buku log, jurnal latihan dan kegiatan regu

Buku log atau jurnal latihan mencatat apa yang terjadi di setiap pertemuan: tanggal, materi atau kegiatan yang dilakukan, siapa yang bertugas, dan hasil atau evaluasi singkatnya. Buku inilah yang membuat regu punya ingatan.

Cara mengisinya tidak perlu panjang. Tiga sampai lima baris per latihan sudah cukup: apa kegiatannya, bagaimana jalannya, dan apa yang perlu diperbaiki minggu depan. Yang menulis bisa bergiliran di antara anggota, supaya semua belajar mencatat dan semua merasa memiliki buku itu. Buku log juga berguna saat menyusun program latihan berikutnya, karena pembina dan pemimpin regu bisa melihat apa yang sudah tercapai. Panduan menyusun program latihan bisa dibaca di artikel Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang).

Buku kas, uang regu tercatat rapi

Buku kas mencatat semua uang yang masuk dan keluar dari regu: iuran anggota, sumbangan, pemasukan dari kegiatan, serta pengeluaran untuk bahan latihan atau perlengkapan. Setiap baris sebaiknya memuat tanggal, uraian, pemasukan, pengeluaran, dan saldo.

Aturan praktisnya: uang regu tidak boleh dicampur dengan uang pribadi siapa pun, dan saldo dihitung ulang setiap kali ada transaksi, bukan di akhir bulan. Bendahara regu memegang buku kas, tetapi pemimpin regu dan pembina berhak memeriksanya kapan saja. Keterbukaan seperti ini mencegah salah paham dan melatih anggota bertanggung jawab atas uang bersama.

Inventaris, daftar perlengkapan regu

Inventaris adalah daftar barang milik regu: tenda, tongkat, tali, kompas, peralatan masak, kotak P3K, dan perlengkapan lain yang dipakai bersama. Setiap barang dicatat dengan jumlah, kondisi, dan penanggung jawabnya.

Inventaris sebaiknya diperiksa secara berkala, misalnya setiap awal semester atau sebelum perkemahan. Pemeriksaan rutin membuat regu tahu perlengkapan apa yang masih layak pakai, apa yang perlu diperbaiki, dan apa yang perlu dibeli. Kebiasaan sederhana ini juga mengajarkan anggota merawat barang bersama. Tips merawat perlengkapan setelah kegiatan bisa dibaca di artikel Merawat Tenda Sepulang Kemah (https://www.pramuka.net/bacaan/merawat-tenda-sepulang-kemah).

Bila ingin mulai dari format yang sudah jadi

Menyusun kelima buku di atas dari nol memang bisa dilakukan, tetapi membutuhkan waktu dan sering kali hasilnya tidak konsisten antar regu. Bagi regu atau pembina yang ingin langsung memakai format yang sudah jadi, tersedia paket Administrasi Regu Penggalang (https://shop.pramuka.net/products/administrasi-regu-penggalang) di toko pramuka.net. Paket ini berisi 12 template siap edit dalam format PDF dan DOCX, mencakup buku kas, inventaris, daftar hadir, jurnal latihan, program kerja tahunan, dan kalender latihan, lengkap dengan contoh terisi dan panduan penggunaan.

Tips agar administrasi regu tetap berjalan

Administrasi yang baik bukan yang paling tebal, melainkan yang paling sering dipakai. Mulailah dari lima buku di atas, isi secara rutin, dan tugaskan satu orang sebagai penanggung jawab tiap buku. Bila ada anggota yang berganti tugas, serah terima dilakukan dengan buku-bukunya, bukan hanya dengan ucapan.

Satu hal lagi yang sering dilupakan: simpan salinan digital. Foto atau pindai halaman-halaman penting dan simpan di folder bersama yang bisa diakses pembina. Administrasi yang tertib memang tidak membuat regu langsung hebat, tetapi regu yang hebat hampir selalu punya administrasi yang tertib.', 870, NULL, '["administrasi regu", "penggalang", "buku regu", "daftar hadir", "buku log", "buku kas", "inventaris regu"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'administrasi-regu-penggalang');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-2f01f9b5-3cab-43f4-ab1f-afb2649a6dd8', 'kontribusi-dasa-darma-pramuka-10-butir-makna-dan-contoh-dal-2f01f9b5-3cab-43f4-ab1f-afb2649a6dd8', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Dasa Darma Pramuka: 10 Butir, Makna, dan Contoh dalam Kehidupan Sehari-hari', 'c2', 'Dasa Darma Pramuka: 10 butir lengkap, makna tiap butir, dan contoh praktis pengamalannya di sekolah, di rumah, dan di kegiatan Pramuka sehari-hari.', 'Dasa darma pramuka adalah sepuluh ketentuan moral yang menjadi pedoman tingkah laku setiap anggota Gerakan Pramuka. Kata dasa berarti sepuluh, sedangkan darma berarti perbuatan baik. Jadi, dasa darma pramuka bisa dibaca sebagai sepuluh perbuatan baik yang wajib dihayati dan diamalkan, bukan sekadar dihafal untuk ujian.

Dasa darma pramuka termasuk dalam kode kehormatan Pramuka dan dimuat dalam Undang-Undang Nomor 12 Tahun 2010 tentang Gerakan Pramuka. Rumusan yang berlaku sampai sekarang adalah rumusan terakhir yang ditetapkan melalui Surat Keputusan Kwarnas Gerakan Pramuka No. 203 Tahun 2009. Dasa darma pramuka juga ditepati lewat Tri Satya. Lihat artikel Tri Satya dan Dwi Satya Pramuka (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka).

Sepuluh butir dasa darma pramuka selengkapnya adalah sebagai berikut.

• 1. Takwa kepada Tuhan Yang Maha Esa.
• 2. Cinta alam dan kasih sayang sesama manusia.
• 3. Patriot yang sopan dan kesatria.
• 4. Patuh dan suka bermusyawarah.
• 5. Rela menolong dan tabah.
• 6. Rajin, terampil, dan gembira.
• 7. Hemat, cermat, dan bersahaja.
• 8. Disiplin, berani, dan setia.
• 9. Bertanggung jawab dan dapat dipercaya.
• 10. Suci dalam pikiran, perkataan, dan perbuatan.

Butir pertama, takwa kepada Tuhan Yang Maha Esa, adalah fondasi dari sembilan butir lainnya. Takwa berarti menjalankan perintah Tuhan sesuai agama yang dianut dan menjauhi larangan-Nya. Contohnya sederhana: beribadah tepat waktu, berdoa sebelum dan sesudah kegiatan, menghormati teman yang berbeda agama, serta menghormati orang tua dan guru.

Butir kedua, cinta alam dan kasih sayang sesama manusia, mengajarkan anggota Pramuka untuk peduli pada lingkungan dan pada orang lain. Contohnya membuang sampah pada tempatnya, tidak memetik tumbuhan sembarangan saat berkemah, menanam pohon di lingkungan gugus depan, serta membantu teman yang kesulitan tanpa diminta. Latihan paling nyata untuk butir ini adalah kegiatan bakti lingkungan, lihat artikel Aksi Lingkungan Pramuka (https://www.pramuka.net/bacaan/aksi-lingkungan-pramuka).

Butir ketiga, patriot yang sopan dan kesatria, berarti cinta tanah air yang diwujudkan dengan sikap sopan dan berani membela kebenaran. Seorang Pramuka menghormati bendera Merah Putih dan lagu Indonesia Raya, berbahasa santun kepada siapa pun, berani mengakui kesalahan, dan membela teman yang diperlakukan tidak adil.

Butir keempat, patuh dan suka bermusyawarah, mengajarkan anggota Pramuka untuk menaati aturan dan menyelesaikan perbedaan pendapat lewat musyawarah, bukan paksaan. Contohnya menaati tata tertib gugus depan, mendengarkan pendapat anggota regu sampai selesai, dan menerima hasil musyawarah. Pembina bisa melatihnya lewat musyawarah regu sebelum menentukan program, lihat artikel Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu).

Butir kelima, rela menolong dan tabah, berarti siap membantu sesama tanpa pamrih dan tidak mudah menyerah saat menghadapi kesulitan. Contohnya menolong korban kecelakaan kecil dengan pertolongan pertama, membantu warga saat kerja bakti, atau tetap menyelesaikan pendakian meski hujan dan lelah. Wujud nyata butir ini adalah bakti sosial yang tepat sasaran, lihat artikel Bakti Sosial Tepat Sasaran: Menentukan Penerima (https://www.pramuka.net/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima).

Butir keenam, rajin, terampil, dan gembira, mengingatkan bahwa belajar dan berkarya harus dilakukan dengan sungguh-sungguh sekaligus dengan hati senang. Rajin berarti tidak menunda tugas, terampil berarti terus mengasah kecakapan, dan gembira berarti menjalani prosesnya tanpa mengeluh. Contohnya berlatih simpul sampai bisa, menyelesaikan syarat kecakapan umum dengan tekun, dan tetap ceria saat latihan di bawah terik matahari. Kecakapan yang dilatih lewat SKU dan TKU adalah sarana utama untuk butir ini, lihat artikel SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka).

Butir ketujuh, hemat, cermat, dan bersahaja, mengajarkan anggota Pramuka untuk menggunakan uang, waktu, dan barang secara bijak. Hemat berarti tidak boros, cermat berarti teliti sebelum bertindak, dan bersahaja berarti hidup sederhana tanpa pamer. Contohnya membawa bekal sendiri saat kegiatan, merawat peralatan regu agar awet, mencatat pemasukan dan pengeluaran regu dengan rapi, serta tidak membeli barang yang tidak dibutuhkan. Administrasi regu yang tertib membantu melatih sikap ini, lihat artikel Administrasi Regu Penggalang (https://www.pramuka.net/bacaan/administrasi-regu-penggalang).

Butir kedelapan, disiplin, berani, dan setia, berarti menaati waktu dan aturan, berani mengambil keputusan yang benar, dan setia pada janji serta regunya. Contohnya datang tepat waktu ke latihan, memakai seragam dengan benar, berani menyampaikan pendapat di depan regu, dan tidak meninggalkan regu saat menghadapi tugas sulit.

Butir kesembilan, bertanggung jawab dan dapat dipercaya, adalah ukuran apakah seorang Pramuka bisa diandalkan. Bertanggung jawab berarti berani menanggung akibat dari tugas dan pilihan sendiri, sedangkan dapat dipercaya berarti kata-katanya bisa dipegang. Contohnya menyelesaikan tugas yang sudah diterima tanpa perlu diingatkan, menjaga rahasia regu, dan mengembalikan barang pinjaman dalam keadaan baik.

Butir kesepuluh, suci dalam pikiran, perkataan, dan perbuatan, menjadi penutup sekaligus penjaga sembilan butir sebelumnya. Suci dalam pikiran berarti tidak berprasangka buruk dan tidak merencanakan hal yang merugikan orang lain. Suci dalam perkataan berarti tidak berkata kasar, tidak berbohong, dan tidak menyebarkan kabar yang belum jelas kebenarannya. Suci dalam perbuatan berarti berbuat baik secara nyata, bukan hanya diucapkan.

Cara paling efektif mengamalkan dasa darma pramuka adalah memasukkannya ke dalam kegiatan rutin, bukan hanya menghafalnya di upacara. Pembina bisa memilih satu butir sebagai tema tiap minggu latihan, lalu menutup latihan dengan refleksi singkat: butir apa yang hari ini berhasil diamalkan, dan apa yang masih perlu diperbaiki. Contoh penyusunan programnya ada di artikel Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang).

Dasa darma pramuka bukanlah hafalan untuk dilupakan setelah pelantikan, melainkan ukuran sehari-hari: cara beribadah, cara memperlakukan alam dan sesama, cara bersikap di regu, dan cara menjaga diri.', 819, NULL, '["dasa darma pramuka", "kode kehormatan pramuka", "tri satya", "penggalang", "pembina pramuka"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'dasa-darma-pramuka');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-24e6ac36-8900-47fa-9ea2-7e916d549ebc', 'kontribusi-contoh-program-latihan-mingguan-pramuka-penggala-24e6ac36-8900-47fa-9ea2-7e916d549ebc', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Contoh Program Latihan Mingguan Pramuka Penggalang', 'c2', 'Contoh program latihan mingguan pramuka penggalang: struktur satu sesi 90 menit, rencana delapan minggu, dan tips praktis pembina agar latihan tetap variatif.', 'Menyusun program latihan mingguan pramuka penggalang sering terasa berat karena pembina harus memikirkan materi baru setiap minggu. Padahal kuncinya bukan materi yang selalu baru, melainkan pola yang jelas dan bisa diulang.

Artikel ini menyajikan contoh program yang bisa dipakai ulang setiap semester: struktur satu sesi latihan, contoh rencana delapan minggu, dan tips praktis bagi pembina. Tidak ada tanggal yang mengikat, jadi contoh ini bisa dimulai kapan saja.

Prinsip dasar sebelum menyusun program latihan mingguan.

Latihan Penggalang berjalan dalam sistem regu. Setiap regu dipimpin oleh pimpinan regu, dan anggota belajar memimpin sekaligus dipimpin di dalam regunya. Program yang baik memberi ruang bagi regu untuk berdiskusi, membagi tugas, dan menyelesaikan tantangan bersama.

Satu sesi sebaiknya memadukan nilai dan sikap, pengetahuan kepramukaan, serta keterampilan lapangan. Misalnya, satu pertemuan bisa membahas Dasa Darma secara singkat lalu dilanjutkan praktik simpul.

Program juga perlu terkait dengan SKU. Syarat Kecakapan Umum atau SKU Penggalang disusun bertahap melalui jenjang Ramu, Rakit, dan Terap. Pembina tidak perlu mengejar semua butir sekaligus; cukup petakan butir mana yang sudah dilatih dan mana yang perlu penguatan, lalu masukkan ke rencana minggu berikutnya. Lihat SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka).

Struktur satu sesi latihan yang bisa dipakai setiap minggu.

Sesi latihan yang efektif umumnya berlangsung sekitar 90 sampai 105 menit. Pembina bisa memakai pembagian waktu berikut sebagai kerangka tetap.

• Apel pembukaan dan pengecekan kesiapan regu: 10 menit.
• Permainan pembuka atau yel-yel regu: 10 menit.
• Materi utama, disampaikan singkat dan interaktif: 20 menit.
• Praktik atau tantangan regu: 40 menit.
• Presentasi hasil dan evaluasi singkat: 15 menit.
• Refleksi, pesan pembina, dan apel penutup: 10 menit.

Bagian praktik mendapat porsi terbesar karena Penggalang belajar paling cepat dengan mencoba langsung. Bagian evaluasi tidak boleh dilewatkan.

Contoh rencana delapan minggu yang bervariasi.

Delapan minggu berikut adalah satu putaran contoh. Setelah putaran selesai, pembina bisa mengulang pola yang sama dengan materi lanjutan.

Minggu pertama berfokus pada orientasi regu. Kegiatan meliputi permainan perkenalan antaranggota regu, diskusi singkat tentang peran pimpinan regu dan anggota, serta pembuatan yel-yel regu. Lihat Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu).

Minggu kedua membahas Dasa Darma dalam kehidupan sehari-hari. Pembina mengajak anggota memberi contoh nyata dari tiap butir Dasa Darma, misalnya menolong teman dan menjaga kebersihan lingkungan. Bacaan pendukungnya adalah Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka).

Minggu ketiga berfokus pada Tri Satya dan sandi Pramuka. Setelah pengantar singkat tentang Tri Satya, anggota berlatih membuat dan memecahkan pesan sandi sederhana dalam kelompok kecil, misalnya sandi angka atau sandi kotak. Lihat Tri Satya dan Dwi Satya Pramuka (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka).

Minggu keempat membahas simpul dasar dan tali-temali. Anggota berlatih membuat simpul mati, simpul hidup, simpul pangkal, dan simpul anyam, lalu menggunakannya dalam tantangan kecil, misalnya mengikat tongkat atau membuat tandu sederhana.

Minggu kelima berfokus pada pertolongan pertama dasar: penanganan luka ringan, cara memanggil bantuan, dan isi kotak P3K. Praktik dilakukan lewat simulasi, satu regu menjadi penolong dan regu lain menjadi korban serta pengamat. Lihat Pertolongan Pertama: Skill Pramuka (https://www.pramuka.net/artikel/pertolongan-pertama-skill-pramuka).

Minggu keenam membahas kompas dan penaksiran. Anggota belajar membaca arah mata angin dengan kompas, lalu berlatih menaksir tinggi pohon dan lebar lapangan dengan cara sederhana di halaman sekolah, melalui pos-pos kecil yang dilewati tiap regu.

Minggu ketujuh berfokus pada sandi isyarat dan komunikasi lapangan. Anggota berlatih morse dan semaphore secara bergantian: satu regu mengirim pesan, regu lain menerjemahkannya. Latihan ini melatih ketelitian sekaligus kesabaran. Lihat Morse Code Pramuka Pemula (https://www.pramuka.net/artikel/morse-code-pramuka-pemula).

Minggu kedelapan adalah pekan proyek dan evaluasi. Setiap regu memilih satu proyek kecil, misalnya merawat taman sekolah, membuat pioneering sederhana, atau merencanakan bakti sosial. Gagasan pioneering ada di Pionering Pramuka (https://www.pramuka.net/bacaan/pionering-pramuka), dan perencanaan kegiatan sosial di Bakti Sosial Tepat Sasaran: Menentukan Penerima (https://www.pramuka.net/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima).

Setelah delapan minggu ini, pembina bisa melanjutkan dengan mendirikan tenda dan persiapan perkemahan. Panduan tenda ada di Mendirikan Tenda Dome 10 Menit (https://www.pramuka.net/artikel/mendirikan-tenda-dome-10-menit), dan contoh susunan kegiatan kemah di Rundown Persami Pramuka (https://www.pramuka.net/bacaan/rundown-persami-pramuka).

Tips praktis bagi pembina agar program tetap berjalan.

Pertama, siapkan rencana tertulis sebelum latihan dimulai: satu halaman berisi tujuan, kegiatan tiap blok, alat yang dibutuhkan, dan nama penanggung jawab. Buku Saku Regu (https://www.pramuka.net/bacaan/buku-saku-regu) dan Administrasi Regu Penggalang (https://www.pramuka.net/bacaan/administrasi-regu-penggalang) membantu mencatat rencana serta kehadiran dengan rapi.

Kedua, libatkan pimpinan regu dalam persiapan. Minta pimpinan regu menyiapkan permainan pembuka atau memimpin satu pos latihan.

Ketiga, siapkan rencana cadangan. Bila hujan turun atau lapangan tidak bisa dipakai, alihkan kegiatan ke ruangan dengan permainan dalam ruang, kuis regu, atau diskusi kasus. Panduan menilai risiko ada di Enam Langkah Penerapan Manajemen Risiko Alam Terbuka (https://www.pramuka.net/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka).

Keempat, catat perkembangan tiap regu setiap minggu. Catatan singkat tentang regu yang sudah menguasai simpul atau anggota yang mulai berani memimpin akan sangat membantu saat pembina menyusun putaran berikutnya. Catatan tiga baris setelah latihan sering kali sudah cukup.

Kelima, jaga variasi tanpa mengganti pola. Pola sesi boleh tetap sama, tetapi isi kegiatan perlu berganti: minggu ini tantangan kompas, minggu depan simulasi P3K, minggu berikutnya proyek lingkungan.

Program latihan mingguan pramuka penggalang yang baik tidak harus rumit. Satu kerangka sesi yang jelas, rencana delapan minggu yang bervariasi, dan catatan perkembangan regu sudah cukup untuk membuat latihan berjalan konsisten. Mulailah dari pola di atas dan sesuaikan dengan kebutuhan regu.', 826, NULL, '["program latihan pramuka penggalang", "latihan mingguan penggalang", "program latihan pramuka", "pembina penggalang", "SKU penggalang"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'program-latihan-mingguan-penggalang');
INSERT INTO contributions (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, permalink_slug) VALUES ('kontribusi-c8ca4e24-727d-48c4-85e0-bb44a4f3f5de', 'kontribusi-contoh-rundown-persami-sabtu-minggu-untuk-pengga-c8ca4e24-727d-48c4-85e0-bb44a4f3f5de', '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'Contoh Rundown Persami Sabtu–Minggu untuk Penggalang', 'c3', 'Contoh rundown Persami Pramuka Sabtu–Minggu untuk Penggalang: susunan acara lengkap dari Sabtu sore sampai Minggu siang, siap dipakai dan mudah disesuaikan.', 'Persami adalah singkatan dari Perkemahan Sabtu–Minggu. Kegiatan ini berlangsung dua hari satu malam, biasanya mulai Sabtu sore dan selesai Minggu siang. Bagi Penggalang, Persami sering menjadi perkemahan pertama yang benar-benar terasa seperti kemah: mendirikan tenda sendiri, memasak bersama regu, lalu berkumpul di api unggun pada malam hari.

Masalah yang paling sering dialami pembina bukan kurangnya kegiatan, melainkan jadwal yang terlalu padat atau justru longgar tanpa arah. Artikel ini menyusun satu contoh rundown persami pramuka yang bisa dipakai ulang untuk setiap Persami. Jamnya bisa digeser dan materinya bisa diganti, tetapi alurnya tetap sama: datang dan berkemas, membuka kegiatan, berlatih dan bermain, beristirahat, lalu menutup dengan tertib. Rundown ini bisa dipadukan dengan Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang) supaya materi Persami nyambung dengan latihan rutin.

Rundown Sabtu sore: datang, mendirikan tenda, dan membuka kegiatan

Sabtu sore adalah fondasi seluruh Persami. Kalau kedatangan dan pendirian tenda berantakan, jadwal sesudahnya ikut mundur.

• 13.30–14.00 — Registrasi dan pemeriksaan perlengkapan: daftar hadir, surat izin orang tua, obat pribadi, dan perlengkapan wajib tiap peserta.
• 14.00–15.00 — Mendirikan tenda per regu di kapling masing-masing. Pembina hanya mengawasi, bukan mengambil alih. Panduannya ada di Mendirikan Tenda Dome 10 Menit (https://www.pramuka.net/artikel/mendirikan-tenda-dome-10-menit).
• 15.00–15.30 — Istirahat singkat dan persiapan upacara: merapikan barang, memakai seragam lengkap, dan menyiapkan petugas upacara.
• 15.30–16.00 — Upacara pembukaan Persami: tujuan kegiatan, tata tertib, dan pembagian area disampaikan dengan singkat dan jelas.
• 16.00–17.30 — Materi dan permainan regu. Pilih satu atau dua materi yang ringan dan banyak bergerak, misalnya tali-temali, sandi, atau permainan kerja sama.
• 17.30–19.00 — Istirahat, salat, dan makan malam. Regu yang bertugas memasak mulai lebih awal, regu lain membantu menyiapkan tempat makan.

Rundown Sabtu malam: api unggun dan istirahat

Malam hari adalah bagian yang paling diingat peserta, tetapi juga yang paling butuh pengawasan. Api unggun adalah upacara yang punya tata cara, petugas, dan aturan keselamatan. Siapkan kayu bakar, tempat api, dan ember air sebelum gelap.

• 19.00–19.30 — Persiapan api unggun: petugas berlatih singkat, regu menyiapkan penampilan, dan pembina memeriksa area api serta jalur evakuasi.
• 19.30–21.00 — Upacara api unggun dan pentas kreasi regu. Setiap regu tampil bergiliran lima sampai tujuh menit supaya acara tidak molor. Cara menyusun api yang aman ada di Teknik Membuat Api Unggun (https://www.pramuka.net/artikel/teknik-membuat-api-unggun).
• 21.00–21.30 — Renungan dan wejangan pembina: singkat, tenang, dan menutup hari dengan satu pesan yang jelas, misalnya tentang kerja sama regu.
• 21.30–22.00 — Persiapan tidur: berganti pakaian, menyimpan barang berharga, dan pembina memeriksa tenda satu per satu.
• 22.00–04.30 — Istirahat malam. Pembina berjaga bergiliran dan siap menangani peserta yang sakit atau terbangun di tengah malam.

Rundown Minggu pagi: bangun, bergerak, dan kegiatan lapangan

Minggu pagi jangan diisi materi berat. Peserta baru bangun dan butuh bergerak, makan, dan berkemas.

• 04.30–05.00 — Bangun pagi dan persiapan salat subuh.
• 05.00–05.30 — Salat subuh dan kultum singkat.
• 05.30–06.30 — Senam pagi dan olahraga ringan, dilanjutkan merapikan tenda dan perlengkapan.
• 06.30–07.30 — Sarapan pagi. Regu piket memasak dan membersihkan area makan.
• 07.30–09.30 — Kegiatan lapangan. Pilih satu kegiatan utama, misalnya wide game, penjelajahan singkat, halang rintang, atau pengisian SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka). Satu kegiatan yang tuntas lebih baik daripada tiga kegiatan yang setengah jalan.
• 09.30–10.00 — Istirahat dan minum, sambil memeriksa kondisi peserta yang kelelahan atau kurang tidur.

Rundown Minggu siang: evaluasi, penutupan, dan pulang dengan tertib

Bagian akhir Persami sering terburu-buru karena pembina ingin cepat pulang. Padahal evaluasi singkat dan pembongkaran tenda yang tertib sama pentingnya dengan acara pembukaan.

• 10.00–10.30 — Evaluasi per regu: satu hal yang berjalan baik dan satu hal yang perlu diperbaiki. Pembina mencatatnya untuk Persami berikutnya.
• 10.30–11.30 — Membongkar tenda dan membersihkan area. Tenda dilipat dengan benar, sampah dipilah, dan kapling dikembalikan seperti semula. Caranya ada di Merawat Tenda Sepulang Kemah (https://www.pramuka.net/bacaan/merawat-tenda-sepulang-kemah).
• 11.30–12.00 — Istirahat, salat, dan makan siang.
• 12.00–12.30 — Upacara penutupan Persami: apresiasi kepada regu, pengumuman regu terbaik bila ada, dan penutupan resmi.
• 12.30–13.00 — Foto bersama dan kepulangan peserta. Pastikan setiap peserta dijemput atau pulang sesuai kesepakatan dengan orang tua, dan tidak ada barang tertinggal.

Catatan praktis untuk pembina sebelum Persami dimulai

Rundown yang bagus tetap gagal kalau persiapannya kurang. Seminggu sebelum Persami, pastikan izin lokasi dan surat izin orang tua lengkap, periksa kondisi tenda dan peralatan masak, dan tetapkan pembagian tugas pembina secara tertulis.

Pembagian tugas yang sederhana biasanya cukup. Satu pembina memegang acara dan waktu, satu memegang logistik dan konsumsi, satu memegang kesehatan dan keselamatan, dan satu lagi memegang dokumentasi. Tugas di dalam regu diserahkan kepada pinru dan wakilnya. Pembagian peran yang jelas dijelaskan di Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu) dan bisa dicatat dalam Administrasi Regu Penggalang (https://www.pramuka.net/bacaan/administrasi-regu-penggalang).

Soal keselamatan, lakukan penilaian risiko singkat sebelum kegiatan: periksa prakiraan cuaca, kondisi lapangan, sumber air bersih, akses kendaraan, dan kotak P3K. Langkah-langkahnya mengikuti Enam Langkah Penerapan Manajemen Risiko Alam Terbuka (https://www.pramuka.net/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka). Siapkan juga satu pembina yang tahu dasar Pertolongan Pertama Skill Pramuka (https://www.pramuka.net/artikel/pertolongan-pertama-skill-pramuka) dan nomor kontak darurat yang mudah dihubungi.

Untuk evaluasi setelah Persami, tanyakan tiga hal: apakah jadwal berjalan sesuai waktu, kegiatan mana yang paling disukai peserta, dan masalah apa yang muncul di lapangan. Catat jawabannya dalam satu halaman dan simpan bersama rundown. Persami berikutnya tinggal memperbaiki tiga hal itu, bukan menyusun jadwal dari nol lagi. Bawa juga Buku Saku Regu (https://www.pramuka.net/bacaan/buku-saku-regu) sebagai pegangan cepat di lapangan. Rundown yang baik bukan yang paling padat, melainkan yang selesai tepat waktu dan membuat peserta ingin ikut Persami lagi.', 871, NULL, '["rundown persami", "persami pramuka", "perkemahan sabtu minggu", "penggalang", "susunan acara persami"]', 'artikel', 'diterima', 0, 1, '2026-12-02T14:46:57.000Z', '2026-12-02T14:46:57.000Z', 'rundown-persami-pramuka');
