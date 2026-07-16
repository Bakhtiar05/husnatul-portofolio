import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  ArrowRight,
  Shield,
  Scale,
  Users,
  Award,
  Calendar,
  MapPin,
  GraduationCap,
  FileCheck,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col bg-background overflow-hidden">
      {/* ═══════════════════════════════════════════════════════════════
          HERO — Full-viewport cinematic hero with animated mesh blobs
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
        {/* Animated gradient mesh blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-rose-400/25 to-pink-300/20 dark:from-rose-500/15 dark:to-pink-600/10 blur-[100px] animate-float-slow -z-10" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-pink-300/20 to-rose-200/15 dark:from-pink-600/10 dark:to-rose-700/5 blur-[100px] animate-float-slower -z-10" />
        <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-gradient-to-r from-fuchsia-300/10 to-rose-300/10 dark:from-fuchsia-600/5 dark:to-rose-600/5 blur-[80px] animate-float-slow -z-10" />

        {/* Dot grid pattern */}
        <div className="absolute inset-0 -z-10" style={{
          backgroundImage: 'radial-gradient(circle, oklch(0.645 0.246 16.439 / 0.07) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />

        <div className="container max-w-7xl px-4 md:px-8 mx-auto py-16 md:py-0">
          <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center justify-center">
            {/* Left — Text */}
            <div className="space-y-8 animate-fade-in-up md:pl-4 xl:pl-8">
              {/* Status pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 dark:bg-rose-500/10 px-4 py-2 backdrop-blur-md hover:bg-rose-500/10 transition-colors hover:scale-105 duration-300 cursor-default">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
                </span>
                <span className="text-sm font-medium text-rose-600 dark:text-rose-400">
                  Open to Collaborate
                </span>
              </div>

              {/* Name & title */}
              <div className="space-y-5">
                <h1 className="font-serif text-5xl font-black tracking-tight sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05]">
                  <span className="block text-foreground drop-shadow-sm">Husnatul</span>
                  <span className="block bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 dark:from-rose-400 dark:via-pink-400 dark:to-rose-500 bg-clip-text text-transparent animate-gradient-shift pb-1 drop-shadow-sm">
                    Fadilah
                  </span>
                </h1>

                <div className="flex flex-wrap items-center gap-3">
                  {["HR Supervisor", "Legal", "GA", "AK3U"].map((tag, idx) => (
                    <span
                      key={tag}
                      className={`rounded-full bg-foreground/5 dark:bg-white/10 px-4 py-1.5 text-sm font-semibold text-foreground/80 dark:text-white/80 border border-foreground/10 dark:border-white/10 shadow-sm transition-transform duration-300 cursor-default hover:scale-105 ${idx % 2 === 0 ? "hover:-rotate-2" : "hover:rotate-2"}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="max-w-xl text-muted-foreground text-lg md:text-xl leading-relaxed animate-fade-in-up delay-200">
                Membantu Anda menavigasi dunia karier dengan wawasan dari
                praktisi HR yang berpengalaman mengelola{" "}
                <span className="font-semibold text-rose-600 dark:text-rose-400">
                  1.200+ karyawan
                </span>
                .
              </p>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
                <Link href="/products">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto rounded-full font-semibold text-base px-8 py-6 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-2xl shadow-rose-500/30 transition-all duration-300 hover:scale-105 hover:shadow-rose-500/40 group"
                  >
                    Eksplor Produk & Layanan
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                  </Button>
                </Link>
                <Link href="#about">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto rounded-full font-semibold text-base px-8 py-6 border-border/50 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-300"
                  >
                    Kenali Saya
                  </Button>
                </Link>
              </div>

              {/* Mini stats row */}
              <div className="flex items-center gap-6 pt-4 animate-fade-in-up delay-500">
                {[
                  { value: "1.200+", label: "Karyawan" },
                  { value: "K3", label: "Certified" },
                  { value: "PKWT", label: "Skala Besar" },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-xl font-black text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Portrait with modern frame */}
            <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[480px] animate-scale-in delay-200">
              {/* Glow ring behind image */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-rose-500/20 via-pink-500/10 to-fuchsia-500/20 dark:from-rose-500/10 dark:via-pink-500/5 dark:to-fuchsia-500/10 blur-2xl -z-10" />

              {/* Main image container */}
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden border border-white/20 dark:border-white/10 shadow-2xl shadow-rose-500/10 group">
                <Image
                  src="/husnatul_portrait.png"
                  alt="Husnatul Fadilah - HR Professional"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  priority
                />
                {/* Gradient overlay bottom */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Floating info card on image */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                      HF
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-foreground truncate">
                        Husnatul Fadilah
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        HR Supervisor · IMC Ingredients
                      </p>
                    </div>
                    <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300 border-0 text-[10px] font-bold uppercase tracking-wider ml-auto shrink-0">
                      Active
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-muted-foreground/50 animate-fade-in-up delay-700">
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-muted-foreground/20 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-muted-foreground/40 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MARQUEE — Scrolling expertise ticker
      ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full py-5 bg-gradient-to-r from-rose-500 to-pink-600 dark:from-rose-600 dark:to-pink-700 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-4">
              {[
                "Legal Compliance",
                "Hubungan Industrial",
                "Payroll Management",
                "K3 / AK3U",
                "PKWT Skala Besar",
                "OSS & SIINas",
                "BPJS Administration",
                "TKA Management",
                "Audit Internasional",
                "WLKP & RKL-RPL",
              ].map((item) => (
                <span
                  key={`${i}-${item}`}
                  className="flex items-center gap-2 text-white/90 text-sm font-medium"
                >
                  <Sparkles className="w-3.5 h-3.5 text-white/60" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          ABOUT — Bento grid layout
      ═══════════════════════════════════════════════════════════════ */}
      <section id="about" className="w-full py-24 md:py-32 relative">
        {/* BG blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-rose-500/5 to-transparent blur-[120px] rounded-full -z-10" />

        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Section header */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 dark:bg-rose-500/15 px-4 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Tentang Saya
              </div>
              <h2 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
                Profil Profesional
              </h2>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              {/* Main bio card — spans 4 cols */}
              <Card className="md:col-span-4 bg-gradient-to-br from-background to-rose-50/30 dark:from-card dark:to-rose-950/10 border-border/50 overflow-hidden group hover:shadow-xl hover:shadow-rose-500/5 transition-all duration-500">
                <CardContent className="p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-1 w-8 rounded-full bg-gradient-to-r from-rose-500 to-pink-500" />
                    <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest">
                      Profil
                    </span>
                  </div>
                  <p className="text-muted-foreground md:text-lg leading-[1.8] text-justify">
                    HRGA–Legal Officer dengan pengalaman dalam pengelolaan{" "}
                    <span className="font-semibold text-foreground">
                      legal compliance
                    </span>
                    ,{" "}
                    <span className="font-semibold text-foreground">
                      hubungan industrial
                    </span>
                    ,{" "}
                    <span className="font-semibold text-foreground">
                      payroll management
                    </span>
                    , serta implementasi{" "}
                    <span className="font-semibold text-foreground">
                      Keselamatan dan Kesehatan Kerja (K3)
                    </span>{" "}
                    pada perusahaan manufaktur dengan lebih dari{" "}
                    <span className="font-bold text-rose-600 dark:text-rose-400">
                      1.200 karyawan
                    </span>
                    . Berpengalaman menyusun dan mengelola PKWT skala besar,
                    mengelola perizinan dan pelaporan perusahaan (OSS, SIINas,
                    WLKP, RKL-RPL), administrasi BPJS, pengurusan Tenaga Kerja
                    Asing (TKA), serta memimpin{" "}
                    <span className="font-semibold text-foreground">
                      audit eksternal internasional
                    </span>{" "}
                    hingga perusahaan memperoleh sertifikasi. Memiliki{" "}
                    <span className="font-bold text-rose-600 dark:text-rose-400">
                      Sertifikasi Ahli K3 Umum dari Kemnaker RI
                    </span>{" "}
                    dan berkomitmen memastikan perusahaan berjalan sesuai
                    regulasi.
                  </p>
                </CardContent>
              </Card>

              {/* Stats cards — span 2 cols, 2 rows */}
              <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-1 gap-4">
                <Card className="bg-gradient-to-br from-rose-500 to-pink-600 text-white border-0 overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                  <CardContent className="p-6 md:p-8 flex flex-col items-center justify-center text-center h-full">
                    <Users className="w-7 h-7 mb-3 opacity-80" />
                    <div className="text-4xl md:text-5xl font-black">
                      1.200<span className="text-white/70">+</span>
                    </div>
                    <div className="text-sm text-white/80 font-medium mt-1">
                      Karyawan Dikelola
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-foreground dark:bg-white text-background dark:text-zinc-900 border-0 overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                  <CardContent className="p-6 md:p-8 flex flex-col items-center justify-center text-center h-full">
                    <Shield className="w-7 h-7 mb-3 opacity-70" />
                    <div className="text-xl md:text-2xl font-black">AK3U</div>
                    <div className="text-sm opacity-70 font-medium mt-1">
                      Kemnaker RI
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Expertise mini cards — 4 across, bottom row */}
              {[
                {
                  icon: Shield,
                  title: "K3 Certified",
                  desc: "Ahli K3 Umum — Kemnaker RI",
                },
                {
                  icon: Scale,
                  title: "Legal Compliance",
                  desc: "PKWT, Perizinan & Audit",
                },
                {
                  icon: Award,
                  title: "Audit Internasional",
                  desc: "Sertifikasi Berhasil",
                },
                {
                  icon: Briefcase,
                  title: "BPJS & TKA",
                  desc: "Administrasi Lengkap",
                },
              ].map((item, i) => (
                <Card
                  key={i}
                  className="md:col-span-3 lg:col-span-3 first:md:col-span-3 bg-background/60 dark:bg-card/60 backdrop-blur-sm border-border/50 hover:border-rose-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-500/10 group"
                >
                  <CardContent className="p-5 flex items-center gap-4">
                    <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-rose-100 dark:group-hover:bg-rose-900/50 shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted-foreground truncate">
                        {item.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          EXPERIENCE — Modern timeline with cards
      ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full py-24 md:py-32 bg-slate-50/80 dark:bg-zinc-900/30 border-t border-b border-border/40 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-rose-500/5 to-transparent blur-[100px] rounded-full -z-10" />

        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-4xl mx-auto space-y-16">
            {/* Section header */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 dark:bg-rose-500/15 px-4 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Pengalaman Kerja
              </div>
              <h2 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
                Perjalanan Profesional
              </h2>
            </div>

            {/* Timeline */}
            <div className="relative space-y-8">
              {/* Vertical line */}
              <div className="absolute left-6 md:left-8 top-2 bottom-2 w-[2px] bg-gradient-to-b from-rose-500 via-pink-400/50 to-transparent rounded-full" />

              {[
                {
                  role: "Human Resources Supervisor",
                  company: "IMC - Ingredients",
                  period: "Jun 2026 — Sekarang",
                  location: "Tangerang, Banten",
                  isCurrent: true,
                },
                {
                  role: "HRDGA & Legal",
                  company: "PT. Asietex Sinar Indopratama",
                  period: "Jan 2025 — Mei 2026",
                  location: "On-site",
                  isCurrent: false,
                },
              ].map((exp, i) => (
                <div
                  key={i}
                  className="relative pl-16 md:pl-24 group"
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-[1.05rem] md:left-[1.3rem] top-6 w-5 h-5 rounded-full border-[3px] transition-all duration-300 ${
                      exp.isCurrent
                        ? "border-rose-500 bg-white dark:bg-zinc-900 shadow-lg shadow-rose-500/40 scale-110"
                        : "border-pink-300 dark:border-pink-700 bg-background group-hover:border-rose-400 group-hover:scale-110"
                    }`}
                  />

                  <Card
                    className={`bg-background/80 dark:bg-card/80 backdrop-blur-sm border-border/50 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-rose-500/10 hover:border-rose-500/20 ${
                      exp.isCurrent ? "ring-1 ring-rose-500/15" : ""
                    }`}
                  >
                    <CardContent className="p-6 md:p-8">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                        <div className="space-y-1">
                          <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground">
                            {exp.role}
                          </h3>
                          <p className="text-rose-600 dark:text-rose-400 font-semibold text-base">
                            {exp.company}
                          </p>
                        </div>
                        {exp.isCurrent && (
                          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 border-0 px-3 py-1.5 text-xs font-bold uppercase tracking-wider shrink-0 w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 inline-block animate-pulse" />
                            Saat Ini
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1">
                          <Calendar className="w-3.5 h-3.5 text-rose-500/70" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1">
                          <MapPin className="w-3.5 h-3.5 text-rose-500/70" />
                          {exp.location}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CERTIFICATIONS — Modern grid with hover reveals
      ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full py-24 md:py-32 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-rose-500/5 to-transparent blur-[100px] rounded-full -z-10" />

        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-5xl mx-auto space-y-16">
            {/* Section header */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 dark:bg-rose-500/15 px-4 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Sertifikasi & Pelatihan
              </div>
              <h2 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
                Kualifikasi Profesional
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: Shield,
                  title: "Ahli K3 Umum",
                  issuer: "Kemnaker RI / PT. Garuda Systrain Interindo",
                  highlight: true,
                  color: "from-rose-500 to-pink-600",
                },
                {
                  icon: FileCheck,
                  title: "Microsoft Excel",
                  issuer: "Data Analysis, Logic, & Visualization — Jobstreet",
                  highlight: false,
                  color: "from-slate-600 to-slate-700",
                },
                {
                  icon: Briefcase,
                  title: "HRIS Online Training",
                  issuer: "System Development & Implementation",
                  highlight: false,
                  color: "from-slate-600 to-slate-700",
                },
                {
                  icon: GraduationCap,
                  title: "Training HR Staff",
                  issuer: "Quantum HR Indonesia",
                  highlight: false,
                  color: "from-slate-600 to-slate-700",
                },
              ].map((cert, i) => (
                <Card
                  key={i}
                  className={`relative overflow-hidden border-border/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group ${
                    cert.highlight
                      ? "bg-gradient-to-br from-rose-500 to-pink-600 text-white border-0 hover:shadow-rose-500/25"
                      : "bg-background/80 dark:bg-card/80 backdrop-blur-sm hover:shadow-rose-500/10 hover:border-rose-500/30"
                  }`}
                >
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent -z-0 pointer-events-none" />

                  <CardContent className="p-6 md:p-8 flex items-start gap-5 relative z-10">
                    <div
                      className={`p-4 rounded-2xl shrink-0 transition-all duration-300 group-hover:scale-110 ${
                        cert.highlight
                          ? "bg-white/20 text-white"
                          : "bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      <cert.icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5">
                      <h3
                        className={`font-bold text-lg ${
                          cert.highlight ? "text-white" : "text-foreground"
                        }`}
                      >
                        {cert.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          cert.highlight
                            ? "text-white/80"
                            : "text-muted-foreground"
                        }`}
                      >
                        {cert.issuer}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 ${
                        cert.highlight ? "text-white/60" : "text-rose-400"
                      }`}
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CTA — Dramatic final section
      ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full relative overflow-hidden">
        {/* Full-width gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500 via-pink-500 to-rose-600 dark:from-rose-600 dark:via-pink-600 dark:to-rose-700" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />

        {/* Floating decorative dots */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }} />

        <div className="container px-4 md:px-6 mx-auto relative z-10 py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
              Siap Tingkatkan
              <br />
              Karier Anda?
            </h2>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-xl mx-auto">
              Dapatkan template, panduan, dan layanan review CV langsung dari HR
              Expert bersertifikasi.
            </p>
            <div className="pt-4">
              <Link href="/products">
                <Button
                  size="lg"
                  className="rounded-full font-bold text-base px-10 py-7 bg-white text-rose-600 hover:bg-white/90 shadow-2xl shadow-black/20 transition-all duration-300 hover:scale-105 group"
                >
                  Eksplor Produk & Layanan
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
