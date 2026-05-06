import Reveal from "@/components/reveal";

const services = [
  {
    title: "Gadai iPhone Semua Seri",
    description: "Mulai dari seri lama sampai flagship terbaru dengan penilaian harga yang transparan.",
  },
  {
    title: "Proses Sangat Cepat",
    description: "Verifikasi ringkas, estimasi harga jelas, dan pencairan dana dalam hitungan menit.",
  },
  {
    title: "Tanpa BI Checking",
    description: "Fokus pada kondisi unit dan kelengkapan dokumen dasar tanpa proses berbelit.",
  },
  {
    title: "Bisa Perpanjang",
    description: "Tenor fleksibel dengan opsi perpanjangan yang dijelaskan di awal secara terbuka.",
  },
];

const stats = [
  { label: "Transaksi berhasil", value: "1000+" },
  { label: "Rata-rata pencairan", value: "15 menit" },
  { label: "Tingkat kepuasan", value: "4.9/5" },
];

const testimonials = [
  {
    name: "Rama Putra",
    role: "Freelancer",
    comment:
      "Prosesnya cepat dan penjelasannya detail. Saya bisa cair di hari yang sama tanpa rasa khawatir.",
  },
  {
    name: "Nadia Salma",
    role: "Karyawan Swasta",
    comment:
      "Admin responsif, harga masuk akal, dan iPhone dicek dengan prosedur yang jelas. Kesan pertamanya profesional.",
  },
  {
    name: "Dimas Arif",
    role: "Pemilik Toko Online",
    comment:
      "Saya suka karena tidak terasa seperti layanan pinjaman ilegal. Semua term dijelaskan dari awal.",
  },
  {
    name: "Vina Maheswari",
    role: "Content Creator",
    comment:
      "Tempatnya bersih, proses aman, dan ada opsi perpanjangan kalau dibutuhkan. Cocok untuk dana darurat cepat.",
  },
];

const faqs = [
  {
    question: "Apakah iPhone harus mulus?",
    answer:
      "Tidak harus. Unit dengan minus fisik ringan tetap bisa diajukan selama masih berfungsi dan lolos pengecekan dasar.",
  },
  {
    question: "Berapa lama proses pencairannya?",
    answer:
      "Rata-rata 10 sampai 15 menit setelah unit diverifikasi dan nilai gadai disepakati.",
  },
  {
    question: "Apakah data dan perangkat saya aman?",
    answer:
      "Ya. Proses dilakukan dengan SOP yang jelas, unit tercatat, dan status transaksi dijelaskan transparan sebelum deal.",
  },
  {
    question: "Apakah bisa perpanjang masa gadai?",
    answer:
      "Bisa. Tim kami akan menjelaskan skema perpanjangan sejak awal agar Anda bisa menyesuaikan kebutuhan dana dengan tenang.",
  },
];

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l7 3v5c0 4.4-2.8 8.4-7 10-4.2-1.6-7-5.6-7-10V6l7-3z" />
      <path d="M9.5 12.5l1.7 1.7 3.3-4" />
    </svg>
  );
}

function IconBolt() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M13 2L5 14h6l-1 8 8-12h-6l1-8z" />
    </svg>
  );
}

function IconWallet() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5.5A2.5 2.5 0 0 1 3 16.5z" />
      <path d="M3 8h15a3 3 0 0 1 3 3v1h-4a2 2 0 1 0 0 4h4v.5a3 3 0 0 1-3 3H5.5A2.5 2.5 0 0 1 3 17z" />
      <circle cx="17" cy="14" r="1" />
    </svg>
  );
}

function IconRefresh() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 6v5h-5" />
      <path d="M4 18v-5h5" />
      <path d="M18.4 10A7 7 0 0 0 6.3 7.6L4 9" />
      <path d="M5.6 14A7 7 0 0 0 17.7 16.4L20 15" />
    </svg>
  );
}

const serviceIcons = [IconShield, IconBolt, IconWallet, IconRefresh];

export default function Home() {
  return (
    <div className="relative overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(11,94,215,0.08),_transparent_28%),linear-gradient(180deg,_#ffffff_0%,_#f5f7fb_52%,_#eef4f7_100%)] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#home" className="font-display text-lg font-semibold tracking-tight text-slate-950">
            Gadai<span className="text-[#0b5ed7]">iPhone</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#about" className="hover:text-slate-950">Tentang</a>
            <a href="#services" className="hover:text-slate-950">Layanan</a>
            <a href="#testimoni" className="hover:text-slate-950">Testimoni</a>
            <a href="#faq" className="hover:text-slate-950">FAQ</a>
            <a href="#contact" className="hover:text-slate-950">Kontak</a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 hover:-translate-y-0.5 hover:bg-[#0b5ed7]"
          >
            Cek Harga Sekarang
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="section-shell">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-28">
            <Reveal className="flex flex-col justify-center">
              <span className="mb-5 inline-flex w-fit rounded-full border border-[#0b5ed7]/15 bg-[#0b5ed7]/8 px-4 py-2 text-sm font-medium text-[#0b5ed7]">
                Proses cepat, aman, dan transparan
              </span>
              <h1 className="font-display max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Gadai iPhone Cepat, Aman &amp; Tanpa Ribet
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Dapatkan dana cepat dengan proses verifikasi yang jelas, pencairan dalam hitungan menit, dan layanan yang terasa profesional sejak awal konsultasi.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-full bg-[#0b5ed7] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 hover:bg-[#094fb3]"
                >
                  Cek Harga Sekarang
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-semibold text-slate-900 hover:-translate-y-0.5 hover:border-slate-400"
                >
                  Lihat Layanan
                </a>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {stats.map((stat, index) => (
                  <Reveal
                    key={stat.label}
                    delay={index * 100}
                    className="rounded-3xl border border-slate-200/70 bg-white/90 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
                  >
                    <div className="font-display text-2xl font-semibold text-slate-950">{stat.value}</div>
                    <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                  </Reveal>
                ))}
              </div>
            </Reveal>

            <Reveal delay={150} className="relative flex items-center justify-center">
              <div className="absolute -top-4 right-8 h-24 w-24 rounded-full bg-emerald-400/20 blur-2xl" />
              <div className="absolute bottom-6 left-6 h-28 w-28 rounded-full bg-blue-500/20 blur-3xl" />
              <div className="glass-panel relative w-full max-w-[460px] rounded-[2rem] border border-white/70 p-4 sm:p-6">
                <div className="rounded-[1.75rem] bg-slate-950 p-3 shadow-2xl shadow-slate-950/20">
                  <div className="rounded-[1.4rem] bg-[linear-gradient(180deg,_#eff6ff_0%,_#dbeafe_100%)] p-5">
                    <div className="mx-auto flex h-[480px] max-w-[260px] flex-col rounded-[2.4rem] border-[10px] border-slate-950 bg-white p-4 shadow-[0_30px_60px_rgba(15,23,42,0.18)]">
                      <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-slate-900" />
                      <div className="flex-1 rounded-[1.6rem] bg-[linear-gradient(180deg,_#ffffff_0%,_#ecfeff_100%)] p-4">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>Simulasi Penilaian</span>
                          <span>Aman</span>
                        </div>
                        <div className="mt-6 rounded-3xl bg-slate-950 px-4 py-5 text-white">
                          <p className="text-sm text-white/70">Estimasi Dana</p>
                          <p className="font-display mt-2 text-3xl font-semibold">Rp4.850.000</p>
                          <p className="mt-2 text-xs text-white/70">iPhone 13 128GB, kondisi sangat baik</p>
                        </div>
                        <div className="mt-5 space-y-3">
                          <div className="rounded-2xl border border-slate-200 bg-white p-3">
                            <div className="flex items-center justify-between text-sm text-slate-500">
                              <span>Proses verifikasi</span>
                              <span className="font-medium text-emerald-600">Selesai</span>
                            </div>
                          </div>
                          <div className="rounded-2xl border border-slate-200 bg-white p-3">
                            <div className="flex items-center justify-between text-sm text-slate-500">
                              <span>Pencairan dana</span>
                              <span className="font-medium text-[#0b5ed7]">10 menit lagi</span>
                            </div>
                          </div>
                          <div className="rounded-2xl bg-slate-100 p-3 text-sm text-slate-600">
                            Unit disimpan dengan pencatatan lengkap dan prosedur keamanan berlapis.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -left-4 top-10 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl shadow-slate-900/10">
                  <p className="text-xs text-slate-500">Approval</p>
                  <p className="mt-1 font-semibold text-slate-950">Transparan &amp; cepat</p>
                </div>
                <div className="absolute -right-4 bottom-10 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 shadow-xl shadow-emerald-900/10">
                  <p className="text-xs text-emerald-700">Dana cair</p>
                  <p className="mt-1 font-semibold text-emerald-900">Dalam hitungan menit</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="section-shell py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
            <Reveal className="rounded-[2rem] border border-slate-200/70 bg-white p-8 shadow-[0_20px_50px_rgba(15,23,42,0.07)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0b5ed7]">Tentang Kami</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Solusi gadai iPhone yang terasa aman, legal, dan mudah dipahami.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Kami membantu pengguna iPhone mendapatkan dana cepat tanpa proses yang membingungkan. Fokus kami adalah transparansi nilai, keamanan unit, dan pengalaman yang profesional seperti layanan fintech terpercaya.
              </p>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-3">
              {[
                ["Terpercaya", "Proses terverifikasi dengan pencatatan transaksi yang jelas."],
                ["Transparan", "Nilai gadai, tenor, dan biaya dijelaskan di awal tanpa kejutan."],
                ["Berpengalaman", "Tim terbiasa menangani berbagai seri iPhone dan kebutuhan dana cepat."],
              ].map(([title, description], index) => (
                <Reveal
                  key={title}
                  delay={index * 120}
                  className="rounded-[1.75rem] border border-slate-200/70 bg-[linear-gradient(180deg,_#ffffff_0%,_#f8fafc_100%)] p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
                >
                  <div className="h-11 w-11 rounded-2xl bg-slate-950/5 p-2.5 text-[#0b5ed7]">
                    {index === 0 ? <IconShield /> : index === 1 ? <IconWallet /> : <IconBolt />}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-slate-950">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section-shell py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0b5ed7]">Layanan</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Semua yang Anda butuhkan untuk gadai iPhone secara cepat dan profesional.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service, index) => {
                const ServiceIcon = serviceIcons[index];

                return (
                  <Reveal
                    key={service.title}
                    delay={index * 100}
                    className="group rounded-[1.75rem] border border-slate-200/70 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)] hover:-translate-y-1 hover:border-slate-300"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,_rgba(11,94,215,0.12),_rgba(16,185,129,0.14))] text-[#0b5ed7]">
                      <ServiceIcon />
                    </div>
                    <h3 className="font-display mt-5 text-xl font-semibold text-slate-950">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="testimoni" className="section-shell py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0b5ed7]">Testimoni</p>
                <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Dipilih pengguna iPhone yang butuh layanan cepat tapi tetap ingin merasa aman.
                </h2>
              </div>
              <a href="#contact" className="text-sm font-semibold text-slate-950 hover:text-[#0b5ed7]">
                Ajukan sekarang
              </a>
            </Reveal>

            <div className="mt-10 flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {testimonials.map((testimonial, index) => (
                <Reveal
                  key={testimonial.name}
                  delay={index * 80}
                  className="min-w-[290px] snap-start rounded-[1.75rem] border border-slate-200/70 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)] sm:min-w-[360px]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,_#0b5ed7,_#0f766e)] text-sm font-semibold text-white">
                      {testimonial.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-950">{testimonial.name}</h3>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">“{testimonial.comment}”</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section-shell py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0b5ed7]">Q&amp;A</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Pertanyaan umum yang paling sering ditanyakan calon pelanggan.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                Kami menjaga proses tetap sederhana. Karena itu, jawaban penting seputar kondisi unit, durasi, dan keamanan kami tampilkan langsung secara terbuka.
              </p>
            </Reveal>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Reveal key={faq.question} delay={index * 80}>
                  <details className="group rounded-[1.5rem] border border-slate-200/70 bg-white p-5 shadow-[0_14px_30px_rgba(15,23,42,0.05)]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-slate-950">
                      {faq.question}
                      <span className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-500 group-open:rotate-45">+</span>
                    </summary>
                    <p className="pt-4 pr-10 text-sm leading-7 text-slate-600">{faq.answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="tkb" className="section-shell py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-10">
            <Reveal className="rounded-[2rem] border border-slate-200/70 bg-slate-950 p-8 text-white shadow-[0_28px_70px_rgba(15,23,42,0.24)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-200">Periksa TKB</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                TKB 98% menunjukkan transaksi berjalan sehat dan tingkat keberhasilan yang tinggi.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
                TKB atau Tingkat Keberhasilan Bayar membantu calon pelanggan memahami kualitas pengelolaan transaksi. Nilai yang tinggi memberi sinyal bahwa proses kami tertata, disiplin, dan dapat dipercaya.
              </p>
            </Reveal>

            <Reveal delay={120} className="rounded-[2rem] border border-slate-200/70 bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">Tingkat Keberhasilan Bayar</p>
                  <p className="font-display mt-2 text-5xl font-semibold text-slate-950">98%</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                  Stabil &amp; sehat
                </span>
              </div>
              <div className="mt-8 h-4 rounded-full bg-slate-100">
                <div className="h-4 rounded-full bg-[linear-gradient(90deg,_#0b5ed7_0%,_#10b981_100%)]" style={{ width: "98%" }} />
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ["Penilaian", "Akurat"],
                  ["Keamanan unit", "Terdokumentasi"],
                  ["Transaksi", "Terkelola baik"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 font-semibold text-slate-950">{value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="section-shell pb-20 pt-20 sm:pb-24 sm:pt-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-10">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0b5ed7]">Contact Us</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Ajukan sekarang dan dapatkan estimasi harga iPhone Anda secepat mungkin.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                Tinggalkan data dasar Anda. Tim kami akan menghubungi lewat WhatsApp untuk konfirmasi unit, estimasi harga, dan langkah berikutnya.
              </p>
              <div className="mt-8 space-y-4 rounded-[1.75rem] border border-slate-200/70 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)]">
                <div>
                  <p className="text-sm text-slate-500">WhatsApp</p>
                  <p className="mt-1 text-lg font-semibold text-slate-950">+62 812-3456-7890</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Alamat</p>
                  <p className="mt-1 text-lg font-semibold text-slate-950">Jl. Contoh Finansial No. 18, Jakarta Selatan</p>
                </div>
                <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-100 p-5">
                  <div className="flex h-44 items-center justify-center rounded-[1.1rem] border border-dashed border-slate-300 bg-[linear-gradient(135deg,_#ffffff,_#eef2ff)] text-center text-sm leading-7 text-slate-500">
                    Placeholder area untuk embed Google Maps bila ingin ditambahkan.
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.07)] sm:p-8">
              <form className="grid gap-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                    Nama
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none placeholder:text-slate-400 focus:border-[#0b5ed7] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="whatsapp" className="mb-2 block text-sm font-medium text-slate-700">
                    No WhatsApp
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none placeholder:text-slate-400 focus:border-[#0b5ed7] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="iphone-type" className="mb-2 block text-sm font-medium text-slate-700">
                    Tipe iPhone
                  </label>
                  <input
                    id="iphone-type"
                    name="iphone-type"
                    type="text"
                    placeholder="Contoh: iPhone 13 Pro 256GB"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none placeholder:text-slate-400 focus:border-[#0b5ed7] focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 hover:-translate-y-0.5 hover:bg-[#0b5ed7]"
                >
                  Ajukan Sekarang
                </button>
                <p className="text-sm leading-7 text-slate-500">
                  Dengan mengajukan form ini, Anda akan dihubungi untuk konsultasi awal. Tidak ada komitmen sebelum nilai transaksi disetujui.
                </p>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi via WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#10b981] text-white shadow-[0_18px_40px_rgba(16,185,129,0.35)] hover:-translate-y-1 hover:bg-[#0f9f71]"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.76 11.76 0 0 0 12.14 0C5.54 0 .17 5.36.17 11.97c0 2.11.55 4.17 1.59 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.91 1.51h.01c6.6 0 11.97-5.37 11.97-11.98 0-3.19-1.24-6.19-3.6-8.42zm-8.38 18.37h-.01a9.87 9.87 0 0 1-5.04-1.39l-.36-.21-3.69.97.98-3.6-.24-.37a9.88 9.88 0 0 1-1.52-5.28C2.26 6.53 6.71 2.08 12.15 2.08c2.63 0 5.1 1.02 6.96 2.88a9.79 9.79 0 0 1 2.88 6.97c0 5.44-4.44 9.89-9.85 9.92zm5.42-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.19.29-.77.96-.94 1.16-.17.19-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.03-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.17.19-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.06 2.9 1.2 3.1c.15.2 2.08 3.18 5.04 4.46.7.3 1.25.49 1.68.63.7.22 1.34.19 1.84.11.56-.08 1.77-.72 2.02-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
      </a>
    </div>
  );
}
