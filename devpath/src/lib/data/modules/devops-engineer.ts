import type { BabModule } from '$lib/data/types';

export const modules: BabModule[] = [
	{
		id: 50,
		scope_id: 'devops-engineer',
		bab_number: 1,
		title: 'Konsep DevOps & Budaya Kolaborasi (CALMS, DORA, SRE)',
		subtitle: 'Budaya & Metrik',
		explanation:
			'Dulu tim developer menulis kode lalu melemparkannya ke tim operasi; operasi menjaga server yang tidak mereka pahami, developer menuntut rilis yang tidak pernah mereka pikirkan dampaknya. **DevOps** lahir untuk menghapus pagar itu: satu tim yang sama bertanggung jawab menulis, menguji, merilis, dan mengoperasikan aplikasi. Bukan soal memakai tool tertentu, melainkan budaya *shared ownership* — semua orang ikut menjaga aplikasi tetap sehat di produksi, dan tidak ada lagi alasan "itu bukan urusan saya".\n\nUntuk mengukur sehat tidaknya praktik rilis dipakai **DORA metrics**: *deployment frequency* (seberapa sering rilis keluar), *lead time for changes* (berapa lama dari commit sampai rilis), *change failure rate* (persentase rilis yang menyebabkan kegagalan), dan *mean time to recovery* (berapa cepat pulih dari kegagalan). Metrik ini dilengkapi prinsip **CALMS**: Culture, Automation, Lean, Measurement, dan Sharing. Tim yang sehat tidak mengejar nol kegagalan, melainkan membuat kegagalan menjadi murah dan cepat diperbaiki.\n\nDi sisi operasi, **SRE** (Site Reliability Engineering) memperkenalkan tiga istilah yang sering tertukar: **SLI** adalah angka pengukuran nyata (misalnya persentase request sukses), **SLO** adalah target SLI (misalnya 99,9% sukses), dan **SLA** adalah janji resmi ke pelanggan yang sengaja dibuat lebih longgar. Selisih antara SLO dan SLA disebut *error budget* — sisa toleransi kegagalan yang boleh dipakai untuk rilis. Selama budget masih ada, tim boleh rilis; begitu habis, rilis ditahan sampai kestabilan dipulihkan. Studi kasus: tim yang dulu rilis sekali sebulan kini merilis tiap hari, dan justru jumlah insiden menurun karena setiap perubahan kecil jauh lebih mudah dilacak.',
		sections: [
			{
				heading: 'Istilah yang Wajib Dikenal',
				body: '**SLI** = apa yang diukur. **SLO** = target SLI. **SLA** = janji ke pelanggan. **Error budget** = sisa kegagalan yang boleh terjadi sebelum rilis wajib ditahan.'
			}
		],
		code_snippet: `# Deployment frequency — berapa kali main berubah dalam sebulan
$ git log --since="1 month ago" --oneline main | wc -l

# Lead time — jejak commit pertama sampai masuk main
$ git log --format='%h %ad %s' --date=short -5 main

# Error budget untuk SLO 99.9% dalam 30 hari (43200 menit)
$ awk 'BEGIN { printf "error budget: %.1f menit\\n", (1-0.999)*43200 }'`,
		code_lang: 'bash',
		code_caption: 'dora.sh — ukur frekuensi rilis, lead time, dan sisa error budget',
		image_url: '/diagrams/devops-engineer-b1.svg',
		diagram: null,
		diagram_caption:
			'Gambar 50.1: Lima pilar CALMS — budaya, otomasi, efisiensi kerja, pengukuran, dan berbagi sebagai penyangga praktik DevOps.',
		key_points: [
			'DevOps adalah budaya shared ownership antar tim development dan operasi, bukan sekadar nama tool.',
			'DORA metrics (deployment frequency, lead time, change failure rate, MTTR) menilai sehat tidaknya praktik rilis.',
			'SLI diukur, SLO ditargetkan, SLA dijanjikan; error budget menentukan kapan rilis boleh berhenti.'
		],
		quiz: [
			{
				id: 'devops-engineer-b1-q1',
				question: 'Pernyataan yang paling tepat tentang DevOps adalah...',
				options: [
					'Budaya kolaborasi satu tim yang bertanggung jawab dari kode hingga operasi',
					'Framework baru untuk menggantikan tim quality assurance',
					'Tim khusus yang hanya mengatur server dan proses deployment',
					'Cara mempercepat menulis kode tanpa mengubah cara kerja tim'
				],
				correct_answer_index: 0,
				explanation:
					'Inti DevOps adalah shared ownership: development dan operasi duduk dalam satu tujuan sehingga rilis dipikirkan sejak kode ditulis dan operasi dipikirkan sejak awal. Ia bukan framework, bukan tim baru yang menggantikan QA, dan bukan sekadar trik mempercepat coding.'
			},
			{
				id: 'devops-engineer-b1-q2',
				question: 'DORA metrics yang mengukur waktu dari commit pertama sampai rilis disebut...',
				options: [
					'deployment frequency',
					'lead time for changes',
					'change failure rate',
					'mean time to recovery'
				],
				correct_answer_index: 1,
				explanation:
					'Lead time for changes menempuh perjalanan dari kode ditulis sampai berjalan di produksi, sehingga menangkap kualitas pipeline dan proses review. Deployment frequency menghitung berapa kali rilis, change failure rate menghitung rilis yang gagal, dan MTTR menghitung kecepatan pemulihan.'
			},
			{
				id: 'devops-engineer-b1-q3',
				question: 'Berdasarkan perintah berikut, DORA metrics yang dihitung adalah...',
				code: `$ git log --since="1 month ago" --oneline main | wc -l
42`,
				code_lang: 'bash',
				code_caption: 'hitung perubahan yang masuk main selama sebulan',
				options: [
					'mean time to recovery',
					'change failure rate',
					'deployment frequency',
					'lead time for changes'
				],
				correct_answer_index: 2,
				explanation:
					'Perintah tersebut menghitung jumlah commit yang masuk ke main dalam sebulan, dan pada tim yang menerapkan satu commit berbanding satu rilis, angka itulah deployment frequency. Tidak ada data durasi sehingga lead time tidak terukur, tidak ada data kegagalan sehingga change failure rate tidak ada, dan tidak ada data pemulihan sehingga MTTR juga tidak terukur.'
			},
			{
				id: 'devops-engineer-b1-q4',
				question:
					'SLO aplikasi adalah 99,9% dengan error budget bulanan 43 menit. Setelah 60 menit kegagalan terakumulasi, tindakan yang paling tepat adalah...',
				options: [
					'SLA otomatis dianggap dilanggar dan denda dijatuhkan',
					'SLO dicabut agar tim tidak punya target lagi',
					'Tim tetap boleh rilis karena kegagalan itu wajar',
					'Rilis ditahan dulu sampai kestabilan dipulihkan kembali'
				],
				correct_answer_index: 3,
				explanation:
					'Error budget yang habis berarti toleransi kegagalan terpakai penuh, dan mekanismenya memang menahan rilis agar tidak menambah beban. SLO belum tentu dilanggar oleh SLA karena SLA sengaja dibuat lebih longgar, SLO juga tidak dicabut, dan melanjutkan rilis justru mempercepat kehabisan sisa kestabilan.'
			},
			{
				id: 'devops-engineer-b1-q5',
				question: 'Perbedaan mendasar antara SLA dan SLO adalah...',
				options: [
					'SLA adalah janji ke pelanggan, sedangkan SLO adalah target internal yang dibuat lebih ketat',
					'SLA adalah target internal, sedangkan SLO adalah janji resmi ke pelanggan',
					'Keduanya sama saja dan hanya berbeda istilah',
					'SLA untuk uptime server, sedangkan SLO untuk kecepatan internet'
				],
				correct_answer_index: 0,
				explanation:
					'SLA berada di luar organisasi sebagai komitmen ke pelanggan, sehingga dibuat lebih longgar agar masih ada ruang sebelum sanksi berlaku. SLO berada di dalam tim sebagai batas peringatan dini yang lebih ketat, supaya masalah ditangani jauh sebelum SLA dilanggar.'
			},
			{
				id: 'devops-engineer-b1-q6',
				question: 'Dalam prinsip CALMS, huruf M berdiri untuk...',
				options: [
					'Migration',
					'Measurement',
					'Maintenance',
					'Monitoring'
				],
				correct_answer_index: 1,
				explanation:
					'CALMS adalah Culture, Automation, Lean, Measurement, dan Sharing. Measurement menekankan pentingnya mengukur proses dan hasil dengan metrik yang jelas. Monitoring memang aktivitas yang relevan dalam operasi, tetapi bukan bagian dari akronim CALMS.'
			},
			{
				id: 'devops-engineer-b1-q7',
				question: 'Perintah berikut menghasilkan output "error budget: 43.2 menit". Arti angka tersebut adalah...',
				code: `$ awk 'BEGIN { printf "error budget: %.1f menit\\n", (1-0.999)*43200 }'
error budget: 43.2 menit`,
				code_lang: 'bash',
				code_caption: 'hitung toleransi kegagalan dari target SLO',
				options: [
					'Waktu tunggu maksimal sebelum server wajib dimatikan',
					'Rata-rata durasi satu insiden dalam sebulan',
					'Total toleransi kegagalan pada SLO 99,9% selama sebulan',
					'Biaya tambahan per menit waktu berhenti layanan'
				],
				correct_answer_index: 2,
				explanation:
					'Angka 43,2 menit berasal dari 0,1% dari 30 hari penuh (43.200 menit), yaitu porsi kegagalan yang masih diizinkan oleh SLO 99,9% dalam satu bulan. Ini bukan batas mati server, bukan rata-rata insiden, dan tidak berkaitan dengan biaya.'
			},
			{
				id: 'devops-engineer-b1-q8',
				question:
					'Sebuah tim elite merilis setiap hari, tetapi jumlah insiden justru menurun. Penjelasan yang paling tepat adalah...',
				options: [
					'Tim elite tidak pernah melakukan perubahan yang berisiko',
					'Rilis besar jarang dilakukan sehingga risiko menumpuk menjadi satu waktu',
					'Kegagalan dihindari sepenuhnya berkat pengujian manual yang panjang',
					'Perubahan kecil dan sering membuat masalah cepat terdeteksi dan mudah diperbaiki'
				],
				correct_answer_index: 3,
				explanation:
					'Perubahan kecil membatasi dampak satu kesalahan dan membuat penyebabnya mudah dilacak, sehingga pemulihan juga cepat. Anggapan bahwa tim elite menghindari perubahan atau mengandalkan pengujian manual justru bertentangan dengan definisi frekuensi rilis tinggi dan umpan balik otomatis.'
			},
			{
				id: 'devops-engineer-b1-q9',
				question: 'Dalam konteks SRE, toil didefinisikan sebagai...',
				options: [
					'Pekerjaan manual, berulang, dan bisa diotomatisasi yang menggerus waktu inovasi',
					'Bug kritis yang wajib diperbaiki pada hari yang sama',
					'Dokumentasi teknis yang sudah tidak relevan',
					'Biaya langganan infrastruktur cloud setiap bulan'
				],
				correct_answer_index: 0,
				explanation:
					'Toil adalah pekerjaan operasional yang manual, berulang, dan tanpa nilai tambah jangka panjang; SRE menargetkan sebagian besar waktu di bawah 50% untuk toil agar selebihnya dipakai membangun sistem otomatis. Bug kritis dan dokumentasi bukan definisi toil, dan toil bukan soal biaya langganan.'
			},
			{
				id: 'devops-engineer-b1-q10',
				question: 'Pernyataan yang benar mengenai error budget adalah...',
				options: [
					'Error budget adalah jumlah minimum kegagalan yang wajib terjadi pada setiap rilis',
					'Error budget habis berarti toleransi kegagalan terpakai penuh dan rilis perlu ditahan',
					'Error budget hanya berlaku untuk SLA, bukan untuk SLO',
					'Error budget dihitung dari jumlah baris kode yang ditulis tim'
				],
				correct_answer_index: 1,
				explanation:
					'Error budget adalah sisa ruang kegagalan dari target SLO; selama masih ada, tim bebas rilis, dan begitu habis, fokus berpulih ke kestabilan. Ia justru dihitung dari SLO bukan SLA, tidak pernah menjadi kuota kegagalan wajib, dan tidak ada hubungannya dengan volume kode.'
			}
		]
	},
	{
		id: 51,
		scope_id: 'devops-engineer',
		bab_number: 2,
		title: 'Version Control dengan Git (Branching, Merge & Semver)',
		subtitle: 'Branching & Semver',
		explanation:
			'**Version control** mencatat seluruh riwayat perubahan kode sehingga setiap orang bekerja pada salinannya sendiri tanpa saling menabrakan. Git menyimpan tiga lapisan: *working area* (file yang sedang kamu edit), *staging area* (perubahan yang siap dicommit), dan *commit* (snapshot permanen berikut pesan). Dari sinilah **cabang** lahir: `main` selalu berisi kode yang siap rilis, sedangkan pekerjaan fitur dijalankan di cabang terpisah lalu digabung kembali setelah diuji.\n\nDua alur kerja paling populer adalah **GitFlow** dan **trunk-based**. GitFlow memakai `main`, `develop`, `feature/*`, `release/*`, dan `hotfix/*` — cocok untuk tim yang rilis terjadwal dan perlu menjaga banyak versi sekaligus. Trunk-based menaruh semua orang di `main` dengan cabang fitur yang hidupnya singkat (satu atau dua hari) dan *feature flag* untuk menunda tampilnya fitur — cocok untuk tim yang rilis setiap hari. Saat menggabungkan, **merge** mempertahankan riwayat percabangan apa adanya, sedangkan **rebase** menempelkan ulang commit di atas cabang tujuan agar riwayat linear dan rapi.\n\nSupaya riwayat enak dibaca, pakai **Conventional Commits** dengan awalan `feat:`, `fix:`, atau `chore:` beserta **Semantic Versioning**: `MAJOR.MINOR.PATCH` — perubahan yang tidak kompatibel menaikkan MAJOR, fitur baru menaikkan MINOR, dan perbaikan menaikkan PATCH. Tag versi yang konsisten membuat changelog dan komunikasi rilis jauh lebih mudah. Studi kasus: dengan protected branch yang menuntut review dan CI lulus, dua puluh developer bisa bekerja paralel tanpa takut merusak produksi.',
		code_snippet: `# Kerja di cabang fitur lalu samakan dengan main terbaru
$ git switch -c fitur/notifikasi
$ git fetch origin && git rebase origin/main

# Pesan commit konvensional agar changelog terbaca mesin
$ git commit -m "feat: tambah notifikasi email saat kuis selesai"

# Rilis: tag semver lalu dorong beserta anotasinya
$ git tag -a v2.1.0 -m "rilis notifikasi email"
$ git push origin main v2.1.0`,
		code_lang: 'bash',
		code_caption: 'git.sh — cabang fitur, rebase, commit konvensional, dan tag semver',
		image_url: '/diagrams/devops-engineer-b2.svg',
		diagram: null,
		diagram_caption:
			'Gambar 51.1: Alur GitFlow — cabang fitur lahir dari develop, digabung ke release, naik ke main; hotfix langsung bercabang dari main.',
		key_points: [
			'main selalu siap rilis; fitur dikerjakan di cabang lalu digabung lewat merge atau rebase.',
			'Merge mempertahankan riwayat percabangan, rebase merapikannya — jangan rebase cabang yang sudah dibagikan.',
			'MAJOR.MINOR.PATCH menandai perubahan tidak kompatibel, fitur baru, dan perbaikan.'
		],
		quiz: [
			{
				id: 'devops-engineer-b2-q1',
				question: 'Perbedaan utama antara GitFlow dan trunk-based development adalah...',
				options: [
					'GitFlow tidak memakai branch, sedangkan trunk-based wajib memakai branch',
					'GitFlow punya develop dan release terpisah dengan rilis terjadwal, trunk-based fokus di main dengan cabang pendek dan rilis sering',
					'GitFlow hanya untuk Git, sedangkan trunk-based untuk sistem kontrol versi lain',
					'Trunk-based melarang adanya cabang sama sekali'
				],
				correct_answer_index: 1,
				explanation:
					'GitFlow menata alur lewat cabang develop dan release yang cocok untuk jadwal rilis berkala, sementara trunk-based memendekkan umur cabang agar semua orang cepat kembali ke main. Keduanya tetap memakai branch, dan bukan soal pilihan sistem kontrol versi.'
			},
			{
				id: 'devops-engineer-b2-q2',
				question: 'Perintah berikut akan melakukan hal berikut...',
				code: '$ git switch -c fitur/login',
				code_lang: 'bash',
				code_caption: 'buat cabang baru sekaligus pindah ke sana',
				options: [
					'Membuat cabang fitur/login dan langsung berpindah ke sana',
					'Menghapus cabang fitur/login beserta isinya',
					'Menyalin seluruh repository ke folder baru',
					'Menggabungkan fitur/login ke main'
				],
				correct_answer_index: 0,
				explanation:
					'`git switch -c` adalah gabungan membuat cabang dan berpindah ke dalamnya dalam satu langkah, sehingga kamu langsung bisa mulai bekerja. Perintah ini tidak menghapus apa pun, tidak menyalin repository, dan tidak menggabungkan ke cabang lain.'
			},
			{
				id: 'devops-engineer-b2-q3',
				question: 'Rebase paling aman dilakukan saat...',
				options: [
					'Cabang sudah dibagikan ke orang lain dan dipakai bersama',
					'main sedang diburu untuk rilis darurat',
					'Kamu ingin mempertahankan riwayat percabangan persis seperti aslinya',
					'Cabang fitur pribadi yang belum dibagikan, agar riwayat rapi sebelum digabungkan'
				],
				correct_answer_index: 3,
				explanation:
					'Rebase menulis ulang hash commit, jadi aman hanya pada cabang yang belum dilihat orang lain. Jika cabang sudah dibagikan, rebase membuat riwayat di remote berbeda dan memaksa push bertenaga; untuk cabang umum, merge adalah pilihan yang mempertahankan riwayat.'
			},
			{
				id: 'devops-engineer-b2-q4',
				question:
					'Versi berikutnya mengubah format API sehingga kode lama tidak bisa dipakai lagi. Nomor versi yang tepat adalah...',
				code: `{
  "name": "toko-api",
  "version": "3.4.1"
}`,
				code_lang: 'json',
				code_caption: 'versi paket saat ini sebelum perubahan besar',
				options: ['3.4.2', '3.5.0', '4.0.0', '3.4.1+1'],
				correct_answer_index: 2,
				explanation:
					'Perubahan yang memutus kompatibilitas ke belakang menaikkan MAJOR, jadi 3.4.1 menjadi 4.0.0. PATCH untuk perbaikan tanpa mengubah perilaku, MINOR untuk fitur baru yang tetap kompatibel, dan penambahan build metadata tidak mengubah makna versi.'
			},
			{
				id: 'devops-engineer-b2-q5',
				question: 'Pesan commit "fix: perbaiki perhitungan skor kuis" paling tepat untuk perubahan...',
				options: [
					'Menambahkan fitur baru bagi pengguna',
					'Memperbaiki bug tanpa mengubah perilaku yang dijanjikan',
					'Mengganti seluruh dependency ke versi terbaru',
					'Menghapus kode lama yang sudah tidak terpakai'
				],
				correct_answer_index: 1,
				explanation:
					'Awalan `fix:` menandai perbaikan kesalahan yang mengembalikan perilaku ke yang semestinya, sehingga cocok untuk changelog pengguna. Penambahan fitur memakai `feat:`, perubahan dependency atau pembersihan termasuk kategori `chore:` atau `refactor:`.'
			},
			{
				id: 'devops-engineer-b2-q6',
				question: 'Maksud sebuah cabang ditetapkan sebagai protected branch adalah...',
				options: [
					'Merge hanya boleh terjadi setelah review dan status check CI lulus',
					'Cabang tidak boleh dilihat oleh siapa pun',
					'Semua orang boleh langsung menulis tanpa review',
					'Cabang otomatis dihapus setelah 24 jam'
				],
				correct_answer_index: 0,
				explanation:
					'Protected branch menjaga mutu dengan aturan: push langsung dilarang, perubahan harus lewat pull request, dan status check wajib hijau. Justru sebaliknya dengan opsi lain — cabang tetap terlihat, tetap boleh direview, dan tidak dihapus otomatis.'
			},
			{
				id: 'devops-engineer-b2-q7',
				question: 'Berdasarkan perbandingan berikut, konsekuensi memakai rebase adalah...',
				code: `$ git merge fitur/login   # menyisipkan merge commit, hash lama tetap
$ git rebase main         # menempelkan ulang commit di atas main`,
				code_lang: 'bash',
				code_caption: 'dua cara menggabungkan cabang',
				options: [
					'Riwayat kembali bercabang seperti merge',
					'Semua commit lama dihapus dari repository',
					'Hash commit tidak pernah berubah sama sekali',
					'Hash commit berubah karena perubahan ditulis ulang di atas main'
				],
				correct_answer_index: 3,
				explanation:
					'Rebase membuat salinan commit baru dengan hash berbeda di atas ujung cabang tujuan, sehingga riwayat tampak linear. Commit tidak hilang, justru bertambah salinan; dan karena hash berbeda, riwayat lama di remote harus disamakan lewat push bertenaga.'
			},
			{
				id: 'devops-engineer-b2-q8',
				question: 'Manfaat utama changelog yang dihasilkan dari commit konvensional adalah...',
				options: [
					'Menggantikan kebutuhan tag versi sama sekali',
					'Menghapus kewajiban menulis pesan commit',
					'Meringkas perubahan per rilis agar pengguna tahu apa yang baru',
					'Menghitung cakupan test otomatis'
				],
				correct_answer_index: 2,
				explanation:
					'Karena setiap commit berlabel `feat:` atau `fix:`, changelog bisa disusun otomatis per tag rilis dan langsung dipahami pengguna. Tag tetap diperlukan sebagai penanda rilis, pesan commit tetap ditulis, dan changelog tidak berkaitan dengan coverage test.'
			},
			{
				id: 'devops-engineer-b2-q9',
				question:
					'Dua developer mengubah baris yang sama sehingga muncul konflik. Penanganan yang benar adalah...',
				options: [
					'Menandai repository rusak sehingga harus di-clone ulang',
					'Git menandai bagian yang bersaing, lalu kamu memilih mana yang dipertahankan',
					'Git otomatis memilih versi terbaru dan menghapus versi lain',
					'Perubahan kedua developer otomatis dibuang seluruhnya'
				],
				correct_answer_index: 1,
				explanation:
					'Konflik adalah situasi Git menyerahkan keputusan kepada kamu: file ditandai pada bagian yang bersaing, lalu kamu menyatukannya sesuai maksud, menyimpan, dan melanjutkan commit. Git tidak menghakimi mana yang lebih benar, juga tidak membuang perubahan orang.'
			},
			{
				id: 'devops-engineer-b2-q10',
				question: 'Dalam GitFlow, hotfix didefinisikan sebagai...',
				options: [
					'Cabang perbaikan darurat yang bercabang langsung dari main dan cepat digabungkan kembali',
					'Rilis fitur besar yang tertunda pelaksanaannya',
					'Proses menghapus fitur yang gagal di pasaran',
					'Cabang khusus untuk menulis dokumentasi teknis'
				],
				correct_answer_index: 0,
				explanation:
					'Hotfix lahir langsung dari main karena menangani masalah di produksi, lalu digabung kembali ke main dan develop agar perbaikan tidak hilang. Bukan penundaan rilis, bukan penghapusan fitur, dan bukan cabang dokumentasi.'
			}
		]
	},
	{
		id: 52,
		scope_id: 'devops-engineer',
		bab_number: 3,
		title: 'Continuous Integration & Delivery (GitHub Actions, Pipeline)',
		subtitle: 'Build, Test & Deploy',
		explanation:
			'**Continuous Integration** berarti setiap developer mengirim kode ke repo utama secara sering, dan setiap pengiriman langsung diuji otomatis: dependensi dipasang, test dijalankan, kode dilint. Bila gagal, tim tahu dalam hitungan menit, bukan minggu. Kuncinya adalah *feedback* yang cepat — pipeline yang lambat pasti ditinggalkan orang. **Continuous Delivery** melanjutkannya: artefak yang lolos uji selalu berada dalam kondisi siap ditekan tombol rilisnya, sedangkan **Continuous Deployment** berarti rilis ke produksi terjadi tanpa sentuhan tangan.\n\nStruktur pipeline pada umumnya berurutan: *checkout, install, lint dan test, build, scan, deploy*. Makin cepat tahap awal dijalankan, makin baik, karena memberi umpan balik lebih dulu. Dua hal yang membuat pipeline efisien adalah **cache** (folder dependensi disimpan sehingga install ulang tidak dimulai dari nol) dan **artifact** (hasil build disimpan untuk dipakai tahap berikutnya sehingga tidak dibangun ulang). **Environment gating** menahan deploy produksi sampai diizinkan, biasanya lewat persetujuan reviewer setelah staging hijau.\n\nDi GitHub Actions, konfigurasi ditulis di folder `.github/workflows/` berisi *trigger* (kapan pipeline jalan), *runner* (di mana dijalankan), dan *job* yang saling bersambung. Secret disimpan di penyimpanan khusus dan tidak pernah ditulis di dalam kode. Studi kasus: pipeline yang semula 8 menit dipangkas jadi 3 menit lewat cache; developer jadi lebih sering push, dan justru kebiasaan itulah yang membuat integrasi kontinu bermakna — bukan sekadar file YAML yang ada.',
		code_snippet: `# Tahap pipeline yang sama dengan job CI pada umumnya
$ npm ci && npm run lint && npm test   # umpan balik pertama
$ npm run build                        # artefak siap pakai
$ docker build -t toko-api:$GIT_SHA .  # image deterministik
$ docker push registry.toko.dev/toko-api:$GIT_SHA
$ ./deploy.sh staging                  # environment gating sebelum produksi`,
		code_lang: 'bash',
		code_caption: 'ci.sh — lint, test, build, dorong artefak, lalu deploy ke staging',
		image_url: '/diagrams/devops-engineer-b3.svg',
		diagram: null,
		diagram_caption:
			'Gambar 52.1: Pipeline CI dengan gerbang kualitas — setiap push memicu test; gagal kembali ke developer, lolos lanjut ke deploy bertahap.',
		key_points: [
			'CI menguji setiap push secara otomatis; umpan balik cepat adalah inti pipeline yang sehat.',
			'Cache dan artefak memangkas waktu pipeline, environment gating menahan deploy produksi.',
			'Continuous delivery menyiapkan artefak siap rilis, continuous deployment merilis otomatis.'
		],
		quiz: [
			{
				id: 'devops-engineer-b3-q1',
				question: 'Perbedaan antara continuous delivery dan continuous deployment adalah...',
				options: [
					'Keduanya adalah istilah lain yang maknanya sama persis',
					'Continuous delivery berarti rilis otomatis ke produksi, continuous deployment berarti manual',
					'Continuous delivery menyiapkan artefak selalu siap rilis tetapi rilis masih manual; continuous deployment merilis ke produksi otomatis',
					'Continuous delivery untuk basis data, continuous deployment untuk kode aplikasi'
				],
				correct_answer_index: 2,
				explanation:
					'Pembedanya ada di sentuhan terakhir: continuous delivery menghentikan proses di gerbang rilis yang masih dikonfirmasi manusia, sedangkan continuous deployment melangkahinya sehingga setiap perubahan yang lolos test otomatis sampai ke pengguna.'
			},
			{
				id: 'devops-engineer-b3-q2',
				question:
					'Pipeline berhenti karena `npm test` gagal setelah build berhasil. Tindakan pipeline yang benar adalah...',
				options: [
					'Melewati test dan mencatat kegagalan hanya di log',
					'Menghapus test yang gagal agar status pipeline kembali hijau',
					'Tetap deploy ke produksi lalu memperbaiki setelahnya',
					'Menghentikan pipeline dan mengembalikan kegagalan kepada developer'
				],
				correct_answer_index: 3,
				explanation:
					'Gerbang kualitas memang dirancang untuk menggagalkan pipeline saat test tidak lulus, sehingga perubahan bermasalah tidak pernah menyentuh pengguna. Melewati test, menghapusnya, atau tetap deploy justru mengubah CI menjadi formalitas.'
			},
			{
				id: 'devops-engineer-b3-q3',
				question: 'Install dependensi terlihat jauh lebih cepat pada run berikutnya. Penjelasan yang benar adalah...',
				code: `$ npm ci   # 2m10s (cache hit: node_modules dari run sebelumnya)`,
				code_lang: 'bash',
				code_caption: 'install dependensi dengan cache pipeline',
				options: [
					'Dependensi dipulihkan dari cache alih-alih diunduh dari nol',
					'Test otomatis dilewati begitu cache aktif',
					'Build dijalankan di komputer lokal developer',
					'Pipeline memakai versi npm yang lebih lama'
				],
				correct_answer_index: 0,
				explanation:
					'Cache menyimpan hasil install sebelumnya dan mengembalikannya bila kunci cache cocok, sehingga waktu unduh hilang. Test tetap dijalankan, build tetap di runner, dan versi npm tidak berubah hanya karena cache.'
			},
			{
				id: 'devops-engineer-b3-q4',
				question:
					'Dalam workflow, sebuah job diberi `environment: production` yang dilindungi proteksi. Maknanya adalah...',
				options: [
					'File workflow disimpan di dalam folder bernama production',
					'Deploy menunggu persetujuan reviewer sebelum benar-benar dijalankan',
					'Runner otomatis dihapus begitu deploy selesai',
					'Kode dienkripsi selama proses deploy berlangsung'
				],
				correct_answer_index: 1,
				explanation:
					'Environment pada CI menyimpan aturan proteksi, termasuk persetujuan manual dan secret khusus, sehingga job di dalamnya tidak jalan sebelum izin diberikan. Ini mekanisme gating, bukan lokasi file, bukan penghapusan runner, dan bukan enkripsi kode.'
			},
			{
				id: 'devops-engineer-b3-q5',
				question: 'Peran artefak (artifact) dalam pipeline adalah...',
				options: [
					'Menyimpan secret agar tidak bocor',
					'Menghapus kebutuhan version control pada proyek',
					'Membawa hasil build antar job agar tidak dibangun ulang',
					'Menggantikan seluruh test otomatis'
				],
				correct_answer_index: 2,
				explanation:
					'Artefak membuat satu hasil build dipakai ulang oleh tahap berikutnya sampai rilis, menjamin yang diuji persis sama dengan yang dideploy. Artefak tidak menyimpan secret, tidak menggantikan Git, dan tidak menggantikan test.'
			},
			{
				id: 'devops-engineer-b3-q6',
				question: 'Urutan tahap pipeline yang paling memberi umpan balik cepat adalah...',
				options: [
					'Deploy, build, test, lint',
					'Test, lint, build, deploy',
					'Build, deploy, test, lint',
					'Install, lint dan test, build, scan, deploy'
				],
				correct_answer_index: 3,
				explanation:
					'Pemeriksaan termurah dijalankan lebih dulu sehingga kesalahan sederhana ketahuan dalam hitungan detik, baru tahap berat dan berisiko menyusul. Urutan lain menaruh deploy di depan atau menjalankan test sebelum dependensi terpasang, yang tidak logis.'
			},
			{
				id: 'devops-engineer-b3-q7',
				question: 'Perintah berikut akan melakukan hal berikut...',
				code: '$ gh workflow run ci.yml --ref main',
				code_lang: 'bash',
				code_caption: 'jalankan workflow dari baris perintah',
				options: [
					'Menjalankan pipeline CI pada cabang main secara manual',
					'Menghapus workflow ci.yml dari repository',
					'Membuka pull request baru ke main',
					'Mendorong kode langsung ke produksi'
				],
				correct_answer_index: 0,
				explanation:
					'`gh workflow run` memicu eksekusi workflow terhadap referensi cabang yang disebut, berguna saat trigger otomatis tidak berlaku atau untuk pengujian ulang. Perintah ini tidak menghapus berkas, tidak membuat pull request, dan tetap melewati seluruh aturan job di dalamnya.'
			},
			{
				id: 'devops-engineer-b3-q8',
				question: 'Mengapa secret tidak boleh ditulis langsung di dalam file workflow?',
				options: [
					'Karena file workflow tidak bisa dibaca oleh mesin',
					'Karena riwayat repository membocorkan secret kepada siapa pun yang mengaksesnya',
					'Karena secret hanya berlaku di komputer lokal',
					'Karena workflow tidak mendukung variabel sama sekali'
				],
				correct_answer_index: 1,
				explanation:
					'File yang ter-commit masuk ke riwayat permanen dan bisa dibaca siapa pun yang punya akses, termasuk yang sudah lama keluar tim. Solusinya adalah secret manager milik CI; workflow sendiri mendukung variabel, jadi alasan teknis bukan penyebabnya.'
			},
			{
				id: 'devops-engineer-b3-q9',
				question:
					'Tahap test selama 4 menit menjadi titik lambat pipeline. Strategi perbaikan yang paling tepat adalah...',
				options: [
					'Menjalankan deploy sebelum test selesai',
					'Menghapus test yang dianggap lambat',
					'Memecah test menjadi paralel dan menyimpan cache hasil build sebelumnya',
					'Memindahkan test ke paling akhir setelah deploy'
				],
				correct_answer_index: 2,
				explanation:
					'Paralelisasi dan cache memangkas waktu tanpa mengorbankan cakupan, sehingga umpan balik tetap lengkap dan cepat. Menjalankan deploy sebelum test atau membuang test melanggar prinsip gerbang kualitas, sedangkan menunda test ke akhir memperlambat temuan kesalahan.'
			},
			{
				id: 'devops-engineer-b3-q10',
				question: 'Pengertian continuous integration yang paling tepat adalah...',
				options: [
					'Sama saja dengan membangun kode di komputer masing-masing',
					'Menulis kode otomatis tanpa campur tangan developer',
					'Menguji integrasi hanya sekali pada akhir sprint',
					'Menggabungkan perubahan kode berkala dengan pengujian otomatis pada setiap pengiriman'
				],
				correct_answer_index: 3,
				explanation:
					'CI menuntut perubahan sering masuk ke satu titik integrasi dan langsung diuji bersama, sehingga konflik terdeteksi dini. Bukan pekerjaan lokal yang tidak pernah digabungkan, bukan penggantian peran developer, dan justru bertentangan dengan pengujian yang hanya dilakukan di akhir sprint.'
			}
		]
	},
	{
		id: 53,
		scope_id: 'devops-engineer',
		bab_number: 4,
		title: 'Manajemen Konfigurasi dengan Ansible (Playbook, Role, Idempotensi)',
		subtitle: 'Playbook & Idempotensi',
		explanation:
			'Mengonfigurasi dua puluh server satu per satu lewat SSH adalah pekerjaan lambat dan meninggalkan masalah bernama *config drift*: server yang tadinya identik perlahan berbeda karena ada yang di-patch dan ada yang tidak. **Manajemen konfigurasi** mengubah keadaan server menjadi kode — ditulis di repository, diuji, lalu diterapkan otomatis ke banyak mesin sekaligus. **Ansible** adalah salah satu yang paling ramah pemula karena bekerja *agentless*: cukup satu mesin pengendali (*control node*) yang menjangkau seluruh host di inventory lewat SSH, tanpa perlu memasang agen apa pun di server target.\n\nTiga konsep inti harus dikuasai. **Inventory** adalah daftar host beserta kelompoknya. **Playbook** adalah kumpulan *play* berisi task yang dijalankan berurutan ke tiap host. **Module** adalah unit kerja nyata seperti `apt` untuk memasang paket, `copy` untuk menyalin berkas, dan `service` untuk mengelola layanan. Di atasnya ada **role** — struktur folder yang mengemas playbook, template, dan variabel agar bisa dipakai ulang di proyek lain, serta **variable** yang membuat satu playbook sama bisa melayani staging dan produksi dengan nilai berbeda.\n\nSifat paling penting adalah **idempotensi**: menjalankan playbook yang sama dua kali tidak menambah apa pun, karena Ansible hanya memastikan keadaan sudah sesuai deklarasi. Untuk itu tersedia mode `--check --diff` yang menguji tanpa mengubah, dan `--diff` yang menampilkan perubahan yang akan terjadi. Studi kasus: playbook yang sama menyiapkan lima server baru dalam sepuluh menit, dan dua minggu kemudian dijalankan lagi untuk memperbaiki tiga server yang menyimpang — tanpa satu pun baris konfigurasi diketik ulang.',
		code_snippet: `# Uji dulu tanpa mengubah apa pun (mode check + diff)
$ ansible-playbook -i inventory/hosts site.yml --check --diff

# Terapkan ke seluruh server web memakai modul ad-hoc
$ ansible webservers -m service -a "name=nginx state=started"

# Jalankan berulang — bukti idempotensi bila sudah sesuai
$ ansible-playbook -i inventory/hosts site.yml   # changed=0`,
		code_lang: 'bash',
		code_caption: 'ansible.sh — check mode, modul ad-hoc, dan bukti idempotensi',
		image_url: '/diagrams/devops-engineer-b4.svg',
		diagram: null,
		diagram_caption:
			'Gambar 53.1: Tiga bahan Ansible — inventory menargetkan host, playbook menyusun task, role mengemasnya jadi modul pakai ulang.',
		key_points: [
			'Ansible bekerja tanpa agen: satu control node menjangkau semua host lewat SSH dari inventory.',
			'Idempotensi berarti menjalankan berkali-kali hasilnya sama; --check --diff menguji tanpa mengubah.',
			'Role dan variable memecah konfigurasi menjadi potongan pakai ulang yang berbeda tiap lingkungan.'
		],
		quiz: [
			{
				id: 'devops-engineer-b4-q1',
				question: 'Sifat idempoten pada Ansible berarti...',
				options: [
					'Playbook hanya boleh dijalankan satu kali saja',
					'Setiap kali dijalankan selalu mengubah konfigurasi target',
					'Hasil akhir bergantung pada urutan task dijalankan',
					'Menjalankan playbook dua kali menghasilkan keadaan akhir yang sama'
				],
				correct_answer_index: 3,
				explanation:
					'Idempotensi berarti Ansible menilai keadaan sekarang dibanding deklarasi, lalu hanya menambal yang belum sesuai; jika sudah sesuai tidak ada yang diubah. Justru sebaliknya dengan anggapan bahwa playbook selalu mengubah atau hanya boleh sekali jalan.'
			},
			{
				id: 'devops-engineer-b4-q2',
				question: 'Fungsi inventory dalam Ansible adalah...',
				options: [
					'Menyimpan log hasil eksekusi playbook',
					'Menulis kode aplikasi yang akan dideploy',
					'Daftar host beserta kelompok yang menjadi target playbook',
					'Menggantikan kebutuhan version control'
				],
				correct_answer_index: 2,
				explanation:
					'Inventory menentukan ke mana playbook diarahkan, termasuk pemisahan kelompok seperti webservers dan dbservers beserta variabel tiap host. Log disimpan terpisah, kode aplikasi bukan urusan inventory, dan Ansible tetap memakai Git untuk menyimpan perubahan.'
			},
			{
				id: 'devops-engineer-b4-q3',
				question: 'Berdasarkan perintah berikut, "webservers" adalah...',
				code: '$ ansible webservers -m service -a "name=nginx state=started"',
				code_lang: 'bash',
				code_caption: 'jalankan satu modul ke sekelompok host',
				options: [
					'Nama module service',
					'Kelompok host dari inventory',
					'Nama berkas playbook',
					'Variabel lingkungan produksi'
				],
				correct_answer_index: 1,
				explanation:
					'Posisi pertama pada perintah `ansible` adalah target berupa host atau kelompok dari inventory. Module ditentukan oleh `-m service` dan parameter tambahannya oleh `-a`, sementara playbook dan variabel tidak muncul di perintah ini.'
			},
			{
				id: 'devops-engineer-b4-q4',
				question: 'Perintah yang paling aman dijalankan pertama kali di lingkungan produksi adalah...',
				options: [
					'ansible-playbook site.yml --check --diff',
					'ansible-playbook site.yml --force-all',
					'ansible-playbook site.yml --extra-vars "force=yes"',
					'rm -rf /etc/nginx && ansible-playbook site.yml'
				],
				correct_answer_index: 0,
				explanation:
					'Mode check hanya mensimulasikan perubahan dan diff menampilkannya tanpa menyentuh target, sehingga kamu melihat rencana aksi lebih dulu. Opsi paksa dan penghapusan manual justru menghilangkan lapisan pengaman sebelum perubahan nyata diterapkan.'
			},
			{
				id: 'devops-engineer-b4-q5',
				question: 'Playbook dijalankan kedua kali dan output menunjukkan changed=0 failed=0. Artinya...',
				code: `PLAY [webservers]
changed=0   unreachable=0   failed=0`,
				code_lang: 'bash',
				code_caption: 'hasil eksekusi kedua playbook yang sama',
				options: [
					'Playbook gagal total sehingga tidak ada yang terpasang',
					'Seluruh host dalam keadaan dimatikan',
					'Konfigurasi berubah di semua host sekaligus',
					'Keadaan sudah sesuai deklarasi sehingga tidak ada perubahan yang diperlukan'
				],
				correct_answer_index: 3,
				explanation:
					'changed=0 menandai tidak ada task yang perlu melakukan perubahan karena kondisi target sudah cocok dengan playbook, dan failed=0 menandai tidak ada kegagalan. Angka nol pada changed justru bukti idempotensi, bukan tanda kegagalan.'
			},
			{
				id: 'devops-engineer-b4-q6',
				question: 'Manfaat utama menggunakan role dibanding menulis playbook tunggal adalah...',
				options: [
					'Menjalankan playbook tanpa perlu koneksi SSH',
					'Menghapus kebutuhan memiliki inventory',
					'Mengemas task, template, dan variabel agar dipakai ulang lintas proyek',
					'Menggantikan Git untuk menyimpan kode sumber'
				],
				correct_answer_index: 2,
				explanation:
					'Role memberi struktur tetap sehingga logika konfigurasi bisa dibagikan sebagai modul pakai ulang, lengkap dengan default variable yang tinggal ditimpa. Ansible tetap butuh SSH dan inventory, dan penyimpanan kode tetap urusan Git.'
			},
			{
				id: 'devops-engineer-b4-q7',
				question: 'Config drift terjadi ketika...',
				options: [
					'Versi aplikasi tidak kompatibel satu sama lain',
					'Keadaan server yang tadinya sama menjadi berbeda karena perubahan yang tidak tercatat',
					'Terjadi konflik merge pada repository',
					'Test otomatis gagal di pipeline'
				],
				correct_answer_index: 1,
				explanation:
					'Drift adalah menyimpangnya keadaan nyata dari standar yang diinginkan, biasanya akibat perubahan manual di satu server dan bukan di yang lain. Konflik merge dan kegagalan test adalah masalah lain, bukan perbedaan keadaan antar server.'
			},
			{
				id: 'devops-engineer-b4-q8',
				question: 'Siapa yang menjalankan Ansible menuju server target?',
				options: [
					'Control node lewat SSH, sedangkan target tidak memasang agen',
					'Agen di tiap target yang menghubungi server pusat',
					'Browser yang terbuka di server target',
					'Penyedia cloud yang menjalankannya otomatis setiap jam'
				],
				correct_answer_index: 0,
				explanation:
					'Ansible dikenal agentless: mesin pengendali cukup membuka koneksi SSH (atau WinRM) untuk menjalankan modul di target. Tidak ada agen yang dipasang, tidak ada browser yang terlibat, dan eksekusi dijadwalkan oleh kamu sendiri atau pipeline.'
			},
			{
				id: 'devops-engineer-b4-q9',
				question: 'Perintah berikut menambahkan hal berikut ke eksekusi playbook...',
				code: '$ ansible-playbook site.yml -e "environment=produksi"',
				code_lang: 'bash',
				code_caption: 'menimpa variabel saat runtime',
				options: [
					'Menghapus seluruh variabel lama',
					'Menjalankan playbook dalam mode check',
					'Menentukan daftar host target',
					'Menimpa nilai variabel hanya untuk eksekusi ini saja'
				],
				correct_answer_index: 3,
				explanation:
					'Flag `-e` menyuntikkan extra variable dengan prioritas tertinggi sehingga menimpa nilai bawaan selama run berjalan, lalu hilang pada run berikutnya. Host ditentukan lewat inventory, mode check memakai `--check`, dan variabel lama tidak dihapus.'
			},
			{
				id: 'devops-engineer-b4-q10',
				question: 'Dalam Ansible, handler adalah...',
				options: [
					'Skrip deployment otomatis yang berjalan setiap jam',
					'Pengganti inventory untuk menentukan target',
					'Task khusus yang hanya berjalan bila ada task lain melaporkan perubahan',
					'Pengatur jadwal cron di server target'
				],
				correct_answer_index: 2,
				explanation:
					'Diaktifkan lewat `notify` dari task yang benar-benar berubah, handler mencegah tindakan berulang seperti restart layanan yang tidak perlu. Ia bukan scheduler dan bukan pengganti inventory, melainkan bagian dari mekanisme idempotensi playbook.'
			}
		]
	},
	{
		id: 54,
		scope_id: 'devops-engineer',
		bab_number: 5,
		title: 'Monitoring & Observability (Prometheus, Grafana, Logging)',
		subtitle: 'Metrik, Log & Traces',
		explanation:
			'**Monitoring** menjawab pertanyaan "apakah semuanya normal?" lewat dashboard dan alert yang sudah ditentukan sejak awal. **Observability** menjawab pertanyaan "mengapa tidak normal?" dengan menyediakan tiga jenis data yang saling melengkapi. **Metrics** adalah angka berkelanjutan seperti request per detik, latensi, dan pemakaian memori — murah disimpan dan mudah digrafikkan. **Logs** adalah catatan peristiwa per baris yang kaya detail, tetapi baru berguna bila tertata dan bisa dicari. **Traces** merekam perjalanan satu request melintasi banyak layanan, sehingga titik lambat antar layanan ikut ketahuan.\n\nDi ekosistem Linux, pola yang lazim adalah **Prometheus** yang menarik (*scrape*) metrik dari tiap aplikasi lewat endpoint `/metrics`, menyimpannya sebagai data *time series*, lalu diquery memakai bahasa **PromQL**. **Grafana** menyambungkannya menjadi dashboard yang bisa dilihat siapa pun. Untuk log ada ELK (Elasticsearch, Logstash, Kibana) atau Loki, sedangkan untuk trace ada OpenTelemetry dan Jaeger. Kuncinya jangan mengukur semuanya — pilih *golden signals* yang mewakili pengalaman pengguna: latensi, trafik, kesalahan, dan saturasi.\n\n**Alert** yang baik memicu tindakan, bukan kepanikan. Tiap alert harus punya *runbook* (langkah penanganan), ambang berbasis **SLO** seperti error rate di atas 1% selama lima menit, dan penghindaran *alert fatigue* — ratusan alert merah yang diabaikan justru membuat insiden nyata tenggelam. Studi kasus: error API melonjak; grafik per endpoint langsung menunjukkan `/checkout` bermasalah, log menunjukkan kueri database lambat, dan trace membuktikan 90% waktu habis di satu query — diagnosis tuntas dalam sepuluh menit.',
		code_snippet: `# Tarik metrik dari aplikasi yang mengekspos /metrics
$ curl -s localhost:9090/api/v1/query?query=up

# PromQL: persentase request gagal 5xx dalam 5 menit terakhir
$ curl -sG localhost:9090/api/v1/query \\
  --data-urlencode 'query=sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))'

# Uji aturan alert sebelum dimuat ke Prometheus
$ promtool check rules alerts.yml`,
		code_lang: 'bash',
		code_caption: 'prometheus.sh — query PromQL dan validasi aturan alert',
		image_url: '/diagrams/devops-engineer-b5.svg',
		diagram: null,
		diagram_caption:
			'Gambar 54.1: Tiga pilar observability — metrik, log, dan trace dikumpulkan dari aplikasi, disimpan khusus, lalu tampil di dashboard dan alert.',
		key_points: [
			'Metrics untuk melihat pola, logs untuk detail peristiwa, traces untuk perjalanan request antar layanan.',
			'Prometheus menarik metrik via /metrics lalu diquery dengan PromQL; Grafana memvisualkannya.',
			'Alert berbasis SLO dengan runbook mencegah alert fatigue dan membuat insiden cepat ditangani.'
		],
		quiz: [
			{
				id: 'devops-engineer-b5-q1',
				question: 'Perbedaan mendasar antara monitoring dan observability adalah...',
				options: [
					'Monitoring memantau parameter yang sudah diketahui, observability menyediakan data untuk menjawab pertanyaan tak terduga',
					'Monitoring hanya untuk server, observability hanya untuk aplikasi',
					'Observability sepenuhnya menggantikan monitoring',
					'Keduanya hanya berbeda nama tanpa perbedaan makna'
				],
				correct_answer_index: 0,
				explanation:
					'Monitoring bekerja pada pertanyaan yang sudah diduga sebelumnya seperti "CPU berapa persen", sedangkan observability menyediakan metrik, log, dan trace yang bisa dipakai menyelidiki gejala baru yang belum pernah diramalkan.'
			},
			{
				id: 'devops-engineer-b5-q2',
				question: 'Empat golden signals menurut panduan SRE adalah...',
				options: [
					'CPU, disk, memori, dan jaringan',
					'Latensi, trafik, kesalahan, dan saturasi',
					'Jumlah baris kode, test, commit, dan rilis',
					'Uptime, biaya, jumlah pengguna, dan jumlah server'
				],
				correct_answer_index: 1,
				explanation:
					'Golden signals diambil dari sudut pandang pengguna layanan: seberapa cepat dilayani, berapa banyak permintaan, seberapa sering gagal, dan seberapa dekat kapasitas habis. Metrik mesin seperti CPU tetap berguna, tetapi bukan bagian dari keempat sinyal emas.'
			},
			{
				id: 'devops-engineer-b5-q3',
				question: 'Query berikut mengembalikan nilai 0.042. Arti angka tersebut adalah...',
				code: `sum(rate(http_requests_total{status=~"5.."}[5m]))
/ sum(rate(http_requests_total[5m]))
→ 0.042`,
				code_lang: 'bash',
				code_caption: 'rasio request gagal 5xx terhadap seluruh request',
				options: [
					'42 request per detik',
					'Waktu respons sebesar 42 milidetik',
					'Sekitar 4,2% request berstatus 5xx pada rentang waktu itu',
					'Total 42 request sejak server menyala'
				],
				correct_answer_index: 2,
				explanation:
					'Query membagi laju request 5xx dengan laju seluruh request sehingga hasilnya berupa rasio; 0.042 berarti 4,2% permintaan gagal server. Ini bukan kecepatan, bukan jumlah akumulasi, dan bukan waktu respons.'
			},
			{
				id: 'devops-engineer-b5-q4',
				question: 'Yang dimaksud dengan alert fatigue adalah...',
				options: [
					'Ketidakmampuan Prometheus menyimpan metrik lama',
					'Dashboard monitoring yang terlalu banyak isinya',
					'Log yang tumbuh tanpa batas memenuhi disk',
					'Ratusan alert yang nyaris selalu diabaikan sehingga insiden penting tenggelam'
				],
				correct_answer_index: 3,
				explanation:
					'Alert yang terlalu sensitif membuat tim kehilangan kepekaan, lalu semua notifikasi diredam termasuk yang kritis. Ini bukan masalah penyimpanan, tampilan, atau pertumbuhan log, melainkan kualitas aturan alert.'
			},
			{
				id: 'devops-engineer-b5-q5',
				question: 'Fungsi endpoint /metrics pada aplikasi adalah...',
				options: [
					'Menyajikan metrik aplikasi dalam format yang bisa ditarik Prometheus',
					'Menampilkan halaman status bagi pengguna akhir',
					'Menerima data dari Grafana untuk disimpan',
					'Menyimpan log aplikasi agar tidak hilang'
				],
				correct_answer_index: 0,
				explanation:
					'Endpoint ini mengekspos angka-angka seperti counter dan gauge dalam format standar yang di-scrape Prometheus secara berkala. Data arahnya keluar dari aplikasi, bukan masuk; penyimpanan log dilakukan komponen lain.'
			},
			{
				id: 'devops-engineer-b5-q6',
				question: 'Distributed tracing paling berguna ketika...',
				options: [
					'Melihat total pengguna yang sedang online',
					'Menyelidiki request lambat yang melewati beberapa layanan',
					'Mengukur ukuran berkas log harian',
					'Menggantikan kebutuhan pengujian fungsional'
				],
				correct_answer_index: 1,
				explanation:
					'Trace menautkan satu request dari layanan awal sampai akhir beserta durasi tiap hop, sehingga persis terlihat di layanan mana waktunya habis. Total pengguna dan ukuran log bukan domain trace, dan trace tidak menggantikan test.'
			},
			{
				id: 'devops-engineer-b5-q7',
				question: 'Berdasarkan output berikut, kesimpulan yang benar adalah...',
				code: `$ promtool check rules alerts.yml
SUCCESS: 4 rules found`,
				code_lang: 'bash',
				code_caption: 'validasi berkas aturan alert',
				options: [
					'Berkas alerts.yml sudah dihapus oleh sistem',
					'Alert langsung dikirim ke seluruh anggota tim',
					'Aturan alert valid dan siap dimuat ke Prometheus',
					'Aplikasi sudah selesai dideploy ke produksi'
				],
				correct_answer_index: 2,
				explanation:
					'`promtool check rules` memeriksa sintaks dan ekspresi aturan tanpa mengaktifkannya; pesan SUCCESS berarti keempat aturan lolos uji dan layak dimuat. Perintah ini tidak mengirim notifikasi apa pun dan tidak berkaitan dengan deployment aplikasi.'
			},
			{
				id: 'devops-engineer-b5-q8',
				question: 'Alert berbasis SLO lebih baik daripada ambang sembarangan karena...',
				options: [
					'Karena SLO membuat jumlah alert menjadi lebih banyak',
					'Karena SLO menghapus kebutuhan memiliki dashboard',
					'Karena SLO mengukur biaya langganan server',
					'Karena ambangnya berakar pada janji ke pengguna sehingga memicu tindakan saat pengalaman benar-benar terdampak'
				],
				correct_answer_index: 3,
				explanation:
					'Ambang yang lahir dari SLO menghubungkan alert dengan pengalaman pengguna dan error budget, sehingga notifikasi muncul tepat saat toleransi mulai tergerus. Alert tetap perlu dashboard, dan jumlahnya justru diarahkan agar lebih sedikit tapi bermakna.'
			},
			{
				id: 'devops-engineer-b5-q9',
				question: 'Stack ELK (Elasticsearch, Logstash, Kibana) dirancang untuk menyimpan dan menampilkan...',
				options: [
					'Logs',
					'Metrics time series',
					'Distributed traces',
					'Artefak hasil build pipeline'
				],
				correct_answer_index: 0,
				explanation:
					'ELK mengumpulkan log, mengindeksnya, lalu menyajikannya untuk pencarian dan visualisasi. Metrik ditangani Prometheus, trace oleh sistem seperti Jaeger, dan artefak disimpan oleh penyimpanan milik CI.'
			},
			{
				id: 'devops-engineer-b5-q10',
				question: 'Praktik berikut yang efektif menghindari alert fatigue adalah...',
				options: [
					'Mengirim notifikasi ke semua kanal sekaligus untuk setiap kejadian',
					'Memberi tiap alert ambang yang jelas beserta runbook penanganan',
					'Memicu alert pada setiap perubahan nilai metrik',
					'Menonaktifkan seluruh alert di lingkungan produksi'
				],
				correct_answer_index: 1,
				explanation:
					'Alert yang tervalidasi dengan ambang bermakna dan langkah penanganan jelas hanya muncul saat memang perlu bertindak, sehingga tim tetap responsif. Menyiarkan ke semua kanal dan memicu di setiap perubahan justru mempercepat kelelahan notifikasi.'
			}
		]
	},
	{
		id: 55,
		scope_id: 'devops-engineer',
		bab_number: 6,
		title: 'Strategi Rilis & Manajemen Insiden (Canary, Blue-Green, Postmortem)',
		subtitle: 'Rollback & Postmortem',
		explanation:
			'Rilis adalah momen paling berisiko karena perubahan baru bertemu pengguna nyata. Strategi **rolling** mengganti instance lama satu per satu — cepat, tetapi perubahan menyebar bertahap. **Blue-green** menyiapkan dua lingkungan identik, lalu pengguna dialihkan seketika ke versi baru; rollback berarti memindahkan sakelar kembali. **Canary** menarik sebagian kecil trafik seperti 5% ke versi baru sementara sisanya tetap di lama — risiko dibatasi kecil, dan bila metrik memburuk canary tinggal dihentikan. **Feature flag** bahkan memisahkan *deploy* dari *release*: kode sudah di produksi tetapi fiturnya masih mati dan bisa dinyalakan bertahap.\n\nKuncinya adalah rollback yang cepat dan memang sudah dilatih. Rilis yang tidak bisa dibatalkan dalam lima menit sesungguhnya belum siap. Untuk itu siapkan migrasi database yang kompatibel mundur, metrik yang terpisah per versi supaya regresi ketahuan, dan sakelar pengalihan yang jelas. Dalam **manajemen insiden**, tentukan tingkat keparahan dari SEV1 sampai SEV4, tetapkan incident commander, dan jalankan komunikasi ke pemangku kepentingan — jangan mencari siapa yang salah di tengah insiden, tapi pulihkan dulu layanannya.\n\nSetelah layanan stabil, lakukan **blameless postmortem**: susun timeline berbasis fakta, bedakan *root cause* dari *contributing factors*, tulis action item yang punya pemilik dan tenggat, lalu bagikan temuannya ke seluruh organisasi. Insiden besar yang ditulis rapi justru menjadi pelatihan termurah yang pernah ada. Studi kasus: canary 5% menunjukkan error rate tiga kali lipat dalam empat menit; trafik dialihkan kembali dan insiden selesai tanpa mengganggu 95% pengguna lain.',
		code_snippet: `# Alihkan 5% trafik ke versi baru (canary) lalu pantau metriknya
$ kubectl apply -f canary-5.yaml && watch kubectl get pods -l version=v2

# Metrik memburuk — tarik canary dan kembalikan ke revisi sebelumnya
$ kubectl rollout undo deployment/toko-api

# Sakelar rilis: matikan fitur tanpa perlu deploy ulang kode
$ feature-flags disable checkout-redesign`,
		code_lang: 'bash',
		code_caption: 'rilis.sh — rolling canary, rollback seketika, dan fitur lewat feature flag',
		image_url: '/diagrams/devops-engineer-b6.svg',
		diagram: null,
		diagram_caption:
			'Gambar 55.1: Empat strategi rilis dibandingkan dari sisi risiko, kecepatan rollback, momen paling cocok, dan tingkat kerumitan.',
		key_points: [
			'Canary membatasi risiko ke sebagian kecil trafik; blue-green mengganti seluruh versi lewat sakelar.',
			'Rilis dianggap siap bila rollback bisa dilakukan dalam hitungan menit dan memang dilatih.',
			'Postmortem tanpa menyalahkan menghasilkan action item berpemilik yang mencegah insiden berulang.'
		],
		quiz: [
			{
				id: 'devops-engineer-b6-q1',
				question: 'Strategi rilis canary berarti...',
				options: [
					'Merilis perubahan ke seluruh pengguna sekaligus',
					'Mengarahkan sebagian kecil trafik ke versi baru sementara sisanya tetap memakai versi lama',
					'Menunda rilis sampai pengujian manual selesai seluruhnya',
					'Menjalankan dua server produksi secara permanen'
				],
				correct_answer_index: 1,
				explanation:
					'Canary menguji respons pengguna nyata pada porsi kecil lebih dulu sehingga dampak kegagalan ikut kecil. Bukan penggunaan serentak, bukan penundaan tanpa batas, dan bukan sekadar dua server tanpa pengalihan trafik.'
			},
			{
				id: 'devops-engineer-b6-q2',
				question: 'Perintah berikut akan melakukan hal berikut...',
				code: '$ kubectl rollout undo deployment/toko-api',
				code_lang: 'bash',
				code_caption: 'kembalikan deployment ke revisi sebelumnya',
				options: [
					'Mengembalikan deployment ke revisi sebelumnya',
					'Menghapus deployment beserta semua pod selamanya',
					'Mempercepat pod yang sedang berjalan',
					'Membuat deployment baru dengan nama berbeda'
				],
				correct_answer_index: 0,
				explanation:
					'`rollout undo` membalikkan ReplicaSet ke revisi terakhir yang tersimpan sehingga pod versi lama kembali berjalan. Ini bukan penghapusan, bukan akselerasi, dan tetap memakai nama deployment yang sama.'
			},
			{
				id: 'devops-engineer-b6-q3',
				question: 'Syarat agar rollback benar-benar cepat saat dibutuhkan adalah...',
				options: [
					'Migrasi database langsung ke skema baru tanpa kompatibilitas mundur',
					'Semua fitur baru dinyalakan sejak menit pertama rilis',
					'Rilis dilakukan tanpa dokumentasi sama sekali',
					'Skema mendukung versi sebelumnya dan tersedia sakelar pengalihan yang jelas'
				],
				correct_answer_index: 3,
				explanation:
					'Rollback cepat menuntut data dan kode tetap kompatibel dengan versi lama serta adanya jalur pengalihan yang sudah diuji. Skema yang hanya maju, fitur yang menyala serentak, dan rilis tanpa catatan justru membuat pemulihan lambat dan berisiko.'
			},
			{
				id: 'devops-engineer-b6-q4',
				question: 'Perbedaan antara deploy dan release pada pendekatan feature flag adalah...',
				options: [
					'Tidak ada perbedaan sama sekali',
					'Release selalu terjadi sebelum deploy',
					'Deploy mengirim kode ke produksi, release menyalakan fitur bagi pengguna',
					'Release hanya berlaku untuk aplikasi mobile'
				],
				correct_answer_index: 2,
				explanation:
					'Deploy adalah menempatkan kode ke lingkungan, sedangkan release adalah momen pengguna mulai melihat perubahan. Feature flag memisahkan keduanya sehingga kode bisa diam di produksi tanpa menunggu rilis.'
			},
			{
				id: 'devops-engineer-b6-q5',
				question: 'Insiden berseverity SEV1 paling tepat dipakai untuk kasus...',
				options: [
					'Gangguan kosmetik yang tidak terlihat pengguna',
					'Layanan utama tidak bisa diakses sebagian atau seluruhnya',
					'Perubahan warna tombol pada halaman tertentu',
					'Pembaruan dokumentasi internal'
				],
				correct_answer_index: 1,
				explanation:
					'SEV1 menandai dampak luas terhadap pengguna atau bisnis sehingga memicu eskalasi penuh dan penanganan segera. Gangguan kosmetik dan perubahan dokumen berada di tingkat keparahan paling bawah.'
			},
			{
				id: 'devops-engineer-b6-q6',
				question: 'Urutan penanganan insiden yang benar sejak pertama diketahui adalah...',
				options: [
					'Mitigasi dulu untuk memulihkan layanan, baru menganalisis penyebab',
					'Mencari siapa yang bertanggung jawab, lalu memulihkan layanan',
					'Menulis postmortem lengkap sebelum mencoba tindakan apa pun',
					'Menghubungi vendor sebelum mencoba rollback sendiri'
				],
				correct_answer_index: 0,
				explanation:
					'Prioritas pertama adalah mengembalikan layanan lewat mitigasi seperti rollback atau failover, karena setiap menit berdampak pada pengguna. Analisis penyebab dan dokumentasi dilakukan setelah stabil, bukan sebelumnya.'
			},
			{
				id: 'devops-engineer-b6-q7',
				question: 'Ciri utama sebuah blameless postmortem adalah...',
				options: [
					'Menyebut nama orang yang membuat kesalahan secara terbuka',
					'Menghapus catatan insiden agar tidak menakuti tim',
					'Berisi kesimpulan saja tanpa susunan peristiwa',
					'Berfokus pada sistem dan proses, bukan menyalahkan individu'
				],
				correct_answer_index: 3,
				explanation:
					'Postmortem tanpa menyalahkan membuat orang jujur menceritakan apa yang terjadi, sehingga akar masalah sistemik benar-benar ketahuan. Menyalahkan individu, menghapus jejak, atau laporan tanpa timeline justru mengubur pelajaran berharganya.'
			},
			{
				id: 'devops-engineer-b6-q8',
				question:
					'Setelah canary 5% berjalan, metrik menunjukkan: error rate 0.12 dibanding baseline 0.04. Tindakan paling tepat adalah...',
				code: `canary: error_rate=0.12   baseline: 0.04   trafik=5%`,
				code_lang: 'bash',
				code_caption: 'perbandingan metrik versi baru terhadap versi lama',
				options: [
					'Menaikkan canary menjadi 100% sekarang juga',
					'Mengabaikan karena hanya menyangkut 5% trafik',
					'Menghentikan canary dan mengembalikan trafik ke versi lama',
					'Mematikan seluruh alert agar tidak ramai'
				],
				correct_answer_index: 2,
				explanation:
					'Kenaikan error tiga kali lipat dari baseline adalah sinyal regresi jelas, dan fungsi canary justru menahan dampaknya di 5% pengguna. Melanjutkan atau memperluas hanya memperbesar kerusakan, sedangkan mematikan alert menyembunyikan masalah.'
			},
			{
				id: 'devops-engineer-b6-q9',
				question: 'Kegunaan utama feature flag dalam strategi rilis adalah...',
				options: [
					'Menyimpan secret produksi agar tidak bocor',
					'Menyalakan dan menonaktifkan fitur tanpa deploy ulang kode',
					'Menggantikan pipeline continuous integration',
					'Mengukur latensi server secara real time'
				],
				correct_answer_index: 1,
				explanation:
					'Feature flag memberi sakelar runtime sehingga fitur bisa dimatikan seketika saat bermasalah tanpa menunggu build ulang. Penyimpanan secret, pipeline CI, dan pengukuran latensi adalah kebutuhan lain yang tidak dilayani oleh flag.'
			},
			{
				id: 'devops-engineer-b6-q10',
				question: 'Action item hasil postmortem yang berkualitas harus...',
				options: [
					'Memiliki pemilik, tenggat, dan menutup celah penyebab insiden',
					'Ditulis tanpa tenggat agar tim tetap fleksibel',
					'Berlaku hanya untuk tim yang terlibat langsung dalam insiden',
					'Berupa saran umum tanpa penanggung jawab'
				],
				correct_answer_index: 0,
				explanation:
					'Tindakan tanpa pemilik dan tenggat hanya menjadi dokumen, sedangkan tindakan yang tidak menutup celah penyebab membuat insiden berulang. Keterlibatan lintas tim justru diperlukan karena penyebab sering berada di batas antar tim.'
			}
		]
	},
	{
		id: 56,
		scope_id: 'devops-engineer',
		bab_number: 7,
		title: 'Keamanan DevOps / DevSecOps (SAST, SCA, SBOM, Secret Scanning)',
		subtitle: 'Scan, Secret & SBOM',
		explanation:
			'**DevSecOps** menarik keamanan ke kiri (*shift-left*): diperiksa di IDE dan pipeline, bukan menunggu tim keamanan mengetuk pintu menjelang rilis. Tiga pemeriksaan otomatis paling umum adalah **SAST** yang menganalisis kode sumber mencari pola berbahaya tanpa menjalankannya, **DAST** yang menguji aplikasi yang sudah berjalan dari luar menyerupai serangan nyata, dan **SCA** yang memeriksa *dependency* pihak ketiga terhadap database kerentanan seperti CVE. Ketiganya saling melengkapi: SAST melihat kode tulisan sendiri, SCA melihat pustaka yang dipakai, dan DAST melihat perilaku akhir aplikasi.\n\nDua ancaman paling sering justru berada di luar kode. Pertama, **secret bocor**: API key, token, atau password yang tidak sengaja ter-commit. Sekali masuk riwayat Git, secret harus dianggap sudah bocor — cabut dan rotasi kuncinya lebih dulu, baru bersihkan riwayat. Kedua, **image container yang tidak jelas asalnya**. Untuk itu dipakai *secret scanning* pada setiap push, **SBOM** (Software Bill of Materials) yang mencatat komponen beserta versinya sehingga saat ada CVE baru kamu tahu persis layanan mana yang terdampak, serta **signing image** agar cluster hanya menarik artefak yang berasal dari pipeline resmi.\n\nPola kerjanya: scan dijalankan sebagai tahap pipeline dengan *quality gate* — temuan kritis menggagalkan build, bukan disembunyikan di laporan. Vulnerability management menetapkan batas perbaikan seperti kritis 7 hari dan tinggi 30 hari agar backlog tidak menumpuk. Studi kasus: saat kerentanan kritis melanda library yang dipakai, berkat SBOM tim menemukan 3 dari 40 layanan terdampak dalam beberapa menit lalu memperbaikinya sebelum sempat dieksploitasi.',
		code_snippet: `# 1. Cek secret di seluruh berkas sebelum push
$ gitleaks detect --source . --verbose

# 2. Pindai dependensi dan image untuk kerentanan CVE
$ trivy fs --severity HIGH,CRITICAL .
$ trivy image registry.toko.dev/toko-api:1.2

# 3. Susun SBOM lalu tanda tangani image
$ syft registry.toko.dev/toko-api:1.2 -o spdx-json > sbom.json
$ cosign sign registry.toko.dev/toko-api:1.2`,
		code_lang: 'bash',
		code_caption: 'secops.sh — secret scanning, pindai CVE, SBOM, dan tanda tangan image',
		image_url: '/diagrams/devops-engineer-b7.svg',
		diagram: null,
		diagram_caption:
			'Gambar 56.1: Sabuk keamanan di pipeline — kode dipindai saat ditulis, dependensi saat dipasang, image saat dibangun, lalu ditandatangani sebelum deploy.',
		key_points: [
			'SAST memeriksa kode, DAST menguji aplikasi yang berjalan, SCA menelusuri dependensi ber-CVE.',
			'Secret yang ter-commit dianggap bocor: cabut kuncinya lebih dulu, baru bersihkan riwayat.',
			'SBOM dan signing image membuat asal-usul komponen serta artefak bisa diverifikasi.'
		],
		quiz: [
			{
				id: 'devops-engineer-b7-q1',
				question: 'SAST berbeda dari DAST karena...',
				options: [
					'SAST menguji aplikasi yang berjalan, sedangkan DAST membaca kode sumber',
					'SAST khusus dipakai untuk memeriksa basis data',
					'SAST menganalisis kode tanpa menjalankannya, sedangkan DAST menguji dari luar saat aplikasi berjalan',
					'Keduanya adalah istilah lain dengan makna yang sama'
				],
				correct_answer_index: 2,
				explanation:
					'SAST bekerja statis pada sumber kode sehingga bisa jalan sejak awal, sementara DAST butuh aplikasi hidup dan menyerangnya dari sisi luar. Pemahaman ini juga menentukan posisi keduanya di pipeline, dan bukan untuk memeriksa database.'
			},
			{
				id: 'devops-engineer-b7-q2',
				question:
					'Secret scanning menemukan API key yang ter-commit pada commit lama. Penanganan yang benar adalah...',
				options: [
					'Cukup menghapus berkasnya dari working directory',
					'Dibiarkan karena commit lama tidak dibaca orang',
					'Cukup mengganti nama variabel di kode',
					'Anggap bocor — cabut atau rotasi kuncinya lebih dulu, baru bersihkan riwayat'
				],
				correct_answer_index: 3,
				explanation:
					'Riwayat Git permanen dan mudah dibaca siapa pun yang punya salinan, sehingga penghapusan berkas tidak menghapus jejak. Kunci yang sudah terekspos harus dianggap bocor dan diganti, baru pembersihan history dilakukan.'
			},
			{
				id: 'devops-engineer-b7-q3',
				question: 'Fungsi utama SCA (Software Composition Analysis) adalah...',
				options: [
					'Memeriksa dependensi pihak ketiga terhadap database kerentanan',
					'Menganalisis gaya penulisan kode tim',
					'Menguji performa aplikasi di lingkungan produksi',
					'Membangun image container dari Dockerfile'
				],
				correct_answer_index: 0,
				explanation:
					'SCA menelusuri pustaka yang dipakai beserta versinya lalu mencocokkannya dengan basis CVE, sehingga ketahuan bila komponen punya celah. Analisis gaya kode adalah urusan SAST, performa bukan bagian dari pemindaian komposisi, dan build image adalah tugas pipeline biasa.'
			},
			{
				id: 'devops-engineer-b7-q4',
				question: 'Dari isi SBOM berikut, pertanyaan yang bisa dijawab adalah...',
				code: `{
  "bomFormat": "CycloneDX",
  "components": [
    { "name": "lib-http", "version": "2.4.1" }
  ]
}`,
				code_lang: 'json',
				code_caption: 'cuplikan SBOM format CycloneDX',
				options: [
					'Berapa total biaya lisensi seluruh komponen',
					'Komponen dan versi apa saja yang dipakai aplikasi ini',
					'Siapa saja pengguna aplikasi ini',
					'Kapan waktu terbaik untuk melakukan rilis'
				],
				correct_answer_index: 1,
				explanation:
					'SBOM adalah daftar bahan software berisi nama dan versi setiap komponen, sehingga saat ada CVE tinggal dicocokkan dengan daftar ini. Data harga lisensi, identitas pengguna, dan jadwal rilis bukan isi SBOM.'
			},
			{
				id: 'devops-engineer-b7-q5',
				question: 'Prinsip shift-left dalam DevSecOps berarti...',
				options: [
					'Keamanan dikerjakan setelah aplikasi stabil di produksi',
					'Keamanan sepenuhnya diserahkan ke tim khusus',
					'Pemeriksaan keamanan dipindah lebih awal ke IDE dan pipeline',
					'Keamanan dihapus dari checklist sebelum rilis'
				],
				correct_answer_index: 2,
				explanation:
					'Shift-left menempatkan pemeriksaan sejauh mungkin ke hulu proses sehingga temuan diperbaiki saat konteksnya masih hangat dan biayanya murah. Ia justru menambah keamanan di rilis, bukan menghapusnya atau menunggu fase akhir.'
			},
			{
				id: 'devops-engineer-b7-q6',
				question: 'Mengapa image container perlu ditandatangani dengan cosign?',
				options: [
					'Agar ukuran image menjadi lebih kecil',
					'Agar image bisa diunduh lebih cepat',
					'Agar image tidak perlu dipindai lagi',
					'Agar cluster bisa memverifikasi image berasal dari pipeline resmi'
				],
				correct_answer_index: 3,
				explanation:
					'Tanda tangan kriptografi membuktikan image berasal dari build yang sah dan tidak berubah, sehingga cluster dapat menolak artefak tak dikenal. Signing tidak mengecilkan file maupun mempercepat unduhan, dan tetap tidak menggantikan pemindaian kerentanan.'
			},
			{
				id: 'devops-engineer-b7-q7',
				question: 'Berdasarkan output pemindaian berikut, kesimpulannya adalah...',
				code: `toko-api:1.2 (debian12)
HIGH: 2   CRITICAL: 1`,
				code_lang: 'bash',
				code_caption: 'hasil pemindaian kerentanan image',
				options: [
					'Terdapat tiga temuan kerentanan yang wajib ditindaklanjuti',
					'Image berhasil ditandatangani dengan sukses',
					'Tidak ditemukan kerentanan sama sekali',
					'Pipeline build gagal karena cache habis'
				],
				correct_answer_index: 0,
				explanation:
					'Angka HIGH dan CRITICAL adalah jumlah kerentanan per tingkat keparahan yang terdeteksi pada image; total tiga temuan berarti ada pekerjaan perbaikan. Laporan ini tidak menyinggung penandatanganan, keberhasilan build, atau status cache.'
			},
			{
				id: 'devops-engineer-b7-q8',
				question: 'DAST paling efektif untuk mendeteksi masalah berikut...',
				options: [
					'Tipografi yang salah di komentar kode',
					'Serangan yang baru terlihat saat aplikasi berjalan, misalnya SQL injection lewat input',
					'Dokumentasi API yang kurang lengkap',
					'Berkas sumber yang berukuran terlalu besar'
				],
				correct_answer_index: 1,
				explanation:
					'DAST berinteraksi dengan aplikasi hidup dari luar, sehingga celah yang muncul pada perilaku runtime seperti injeksi lewat form ikut terekam. Komentar kode, kelengkapan dokumen, dan ukuran berkas tidak terlihat dari pengujian hitam-putih ini.'
			},
			{
				id: 'devops-engineer-b7-q9',
				question: 'Aturan bahwa kerentanan kritis wajib diperbaiki maksimal 7 hari berarti...',
				options: [
					'Kerentanan kritis boleh dibiarkan selamanya',
					'Proses scan dihentikan selama tujuh hari',
					'Temuan kritis wajib diperbaiki paling lambat tujuh hari sejak diketahui',
					'Server dimatikan selama tujuh hari untuk pembersihan'
				],
				correct_answer_index: 2,
				explanation:
					'Batas waktu perbaikan membuat temuan tidak menumpuk tanpa kepastian; makin tinggi keparahan, makin pendek tenggatnya. Ini jadwal tindak lanjut, bukan penghentian scan maupun pemadaman server.'
			},
			{
				id: 'devops-engineer-b7-q10',
				question: 'Bila quality gate pemindaian menemukan kerentanan kritis dan menggagalkan build, perilaku yang benar adalah...',
				options: [
					'Build tetap dilanjutkan lalu dikunci secara manual',
					'Temuan diabaikan sampai rilis berikutnya',
					'Pemindaian dimatikan agar pipeline selalu hijau',
					'Rilis tertahan sampai kerentanan kritis diperbaiki'
				],
				correct_answer_index: 3,
				explanation:
					'Gerbang kualitas memang dirancang menahan artefak bermasalah agar tidak sampai ke pengguna; membiarkan, menunda, atau mematikan scan mengubahnya menjadi formalitas. Setelah temuan diperbaiki, build dijalankan ulang dan lolos dengan sendirinya.'
			}
		]
	}
];
