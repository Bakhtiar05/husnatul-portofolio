import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckoutButton } from '@/components/public/checkout-button'
import {
  FileText,
  CalendarDays,
  Headset,
  Package,
  Sparkles,
  ArrowRight,
  Clock,
  ShieldCheck,
  Zap,
} from 'lucide-react'

/* ─────────────────────────── type config ─────────────────────────── */

const TYPE_CONFIG: Record<string, {
  label: string
  gradient: string
  badgeBg: string
  badgeText: string
  accentGlow: string
  dotColor: string
  icon: typeof FileText
  iconBg: string
}> = {
  DOCUMENT: {
    label: 'DOCUMENT',
    gradient: 'from-rose-500 to-pink-600',
    badgeBg: 'bg-rose-500/10 dark:bg-rose-500/20',
    badgeText: 'text-rose-600 dark:text-rose-400',
    accentGlow: 'group-hover:shadow-rose-500/20',
    dotColor: 'bg-rose-500',
    icon: FileText,
    iconBg: 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400',
  },
  EVENT: {
    label: 'EVENT',
    gradient: 'from-pink-500 to-fuchsia-600',
    badgeBg: 'bg-pink-500/10 dark:bg-pink-500/20',
    badgeText: 'text-pink-600 dark:text-pink-400',
    accentGlow: 'group-hover:shadow-pink-500/20',
    dotColor: 'bg-pink-500',
    icon: CalendarDays,
    iconBg: 'bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400',
  },
  SERVICE: {
    label: 'SERVICE',
    gradient: 'from-fuchsia-500 to-purple-600',
    badgeBg: 'bg-fuchsia-500/10 dark:bg-fuchsia-500/20',
    badgeText: 'text-fuchsia-600 dark:text-fuchsia-400',
    accentGlow: 'group-hover:shadow-fuchsia-500/20',
    dotColor: 'bg-fuchsia-500',
    icon: Headset,
    iconBg: 'bg-fuchsia-50 dark:bg-fuchsia-950/50 text-fuchsia-600 dark:text-fuchsia-400',
  },
}

function getTypeConfig(type: string) {
  return TYPE_CONFIG[type] ?? {
    label: type,
    gradient: 'from-slate-500 to-slate-600',
    badgeBg: 'bg-slate-500/10 dark:bg-slate-500/20',
    badgeText: 'text-slate-600 dark:text-slate-400',
    accentGlow: 'group-hover:shadow-slate-500/20',
    dotColor: 'bg-slate-500',
    icon: Package,
    iconBg: 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400',
  }
}

/* ─────────────────────────── page ─────────────────────────── */

export default async function ProductsPage() {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  const productsWithBanners = (products || []).map((product) => {
    let imageUrl = null
    if (product.image_url) {
      const { data } = supabase.storage
        .from('public-assets')
        .getPublicUrl(product.image_url)
      imageUrl = data.publicUrl
    }
    return { ...product, imageUrl }
  })

  const documentProducts = productsWithBanners.filter(p => p.type === 'DOCUMENT')
  const eventProducts = productsWithBanners.filter(p => p.type === 'EVENT')
  const serviceProducts = productsWithBanners.filter(p => p.type === 'SERVICE')
  const totalProducts = productsWithBanners.length

  return (
    <div className="flex flex-col bg-background overflow-hidden">

      {/* ═══════════════════════════════════════════════════════════════
          HERO HEADER — Cinematic full-width header with mesh blobs
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative w-full py-24 md:py-32 lg:py-40 overflow-hidden">
        {/* Animated gradient mesh blobs */}
        <div className="absolute top-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-rose-400/20 to-pink-300/15 dark:from-rose-500/10 dark:to-pink-600/5 blur-[100px] animate-float-slow -z-10" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-pink-300/15 to-fuchsia-200/10 dark:from-pink-600/8 dark:to-fuchsia-700/3 blur-[100px] animate-float-slower -z-10" />
        <div className="absolute top-[30%] left-[60%] w-[250px] h-[250px] rounded-full bg-gradient-to-r from-fuchsia-300/10 to-rose-300/10 dark:from-fuchsia-600/5 dark:to-rose-600/5 blur-[80px] animate-float-slow -z-10" />

        {/* Dot grid pattern */}
        <div className="absolute inset-0 -z-10" style={{
          backgroundImage: 'radial-gradient(circle, oklch(0.645 0.246 16.439 / 0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />

        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 dark:bg-rose-500/10 px-4 py-2 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-widest">
                Katalog Produk
              </span>
            </div>

            <h1 className="font-serif text-5xl font-black tracking-tight sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95]">
              <span className="block text-foreground">Digital Resources</span>
              <span className="block bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 dark:from-rose-400 dark:via-pink-400 dark:to-fuchsia-400 bg-clip-text text-transparent animate-gradient-shift">
                & Services
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-muted-foreground text-lg md:text-xl leading-relaxed animate-fade-in-up delay-200">
              Tingkatkan karier Anda dengan template, panduan, dan layanan review CV langsung dari{' '}
              <span className="font-semibold text-rose-600 dark:text-rose-400">HR Expert bersertifikasi</span>.
            </p>

            {/* Stats row */}
            <div className="flex items-center justify-center gap-8 md:gap-12 pt-4 animate-fade-in-up delay-300">
              {[
                { icon: Package, value: `${totalProducts}`, label: 'Produk' },
                { icon: ShieldCheck, value: 'K3', label: 'Certified' },
                { icon: Zap, value: 'Instant', label: 'Download' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400">
                    <stat.icon className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-black text-foreground leading-none">{stat.value}</div>
                    <div className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CATEGORY NAV — Horizontal pills
      ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full border-t border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-16 z-40">
        <div className="container px-4 md:px-6 mx-auto max-w-7xl">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-none">
            {[
              { label: 'Digital Resources', icon: FileText, count: documentProducts.length, href: '#documents' },
              { label: 'Exclusive Events', icon: CalendarDays, count: eventProducts.length, href: '#events' },
              { label: 'Professional Services', icon: Headset, count: serviceProducts.length, href: '#services' },
            ].map((cat) => (
              <a
                key={cat.label}
                href={cat.href}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-rose-500/10 dark:hover:bg-rose-500/15 border border-transparent hover:border-rose-500/20 transition-all duration-300 whitespace-nowrap shrink-0"
              >
                <cat.icon className="w-3.5 h-3.5" />
                {cat.label}
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-foreground/10 text-[10px] font-bold">
                  {cat.count}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          PRODUCT SECTIONS
      ═══════════════════════════════════════════════════════════════ */}
      <div className="container px-4 md:px-6 py-16 md:py-24 mx-auto max-w-7xl space-y-24 relative">
        {/* Subtle background blob */}
        <div className="absolute top-[20%] right-0 w-[400px] h-[400px] bg-gradient-to-bl from-rose-500/5 to-transparent blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-[10%] left-0 w-[400px] h-[400px] bg-gradient-to-tr from-pink-500/5 to-transparent blur-[120px] rounded-full -z-10" />

        {/* ─── DIGITAL RESOURCES ─── */}
        <section id="documents">
          <SectionHeader
            icon={FileText}
            title="Digital Resources"
            subtitle="Template dan panduan siap pakai untuk perjalanan karier Anda"
            gradient="from-rose-500 to-pink-600"
            iconBg="bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
            {documentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {documentProducts.length === 0 && (
              <EmptyState
                icon={FileText}
                message="Belum ada dokumen tersedia."
                sub="Nantikan template terbaru!"
              />
            )}
          </div>
        </section>

        {/* ─── EXCLUSIVE EVENTS ─── */}
        <section id="events">
          <SectionHeader
            icon={CalendarDays}
            title="Exclusive Events"
            subtitle="Webinar, workshop, dan sesi 1-on-1 dengan HR Expert"
            gradient="from-pink-500 to-fuchsia-600"
            iconBg="bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
            {eventProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {eventProducts.length === 0 && (
              <EmptyState
                icon={CalendarDays}
                message="Belum ada event tersedia."
                sub="Ikuti info webinar dan sesi 1-on-1 terbaru!"
              />
            )}
          </div>
        </section>

        {/* ─── PROFESSIONAL SERVICES ─── */}
        <section id="services">
          <SectionHeader
            icon={Headset}
            title="Professional Services"
            subtitle="Layanan review CV dan konsultasi karier personal"
            gradient="from-fuchsia-500 to-purple-600"
            iconBg="bg-fuchsia-50 dark:bg-fuchsia-950/50 text-fuchsia-600 dark:text-fuchsia-400"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
            {serviceProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {serviceProducts.length === 0 && (
              <EmptyState
                icon={Headset}
                message="Belum ada layanan tersedia."
                sub="Nantikan layanan Review CV terbaru!"
              />
            )}
          </div>
        </section>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          BOTTOM CTA
      ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600 dark:from-rose-600 dark:via-pink-600 dark:to-fuchsia-700" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }} />

        <div className="container px-4 md:px-6 mx-auto relative z-10 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Sparkles className="w-8 h-8 text-white/60 mx-auto" />
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
              Butuh Bantuan Memilih?
            </h2>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-xl mx-auto">
              Hubungi langsung untuk konsultasi gratis dan temukan produk yang paling sesuai dengan kebutuhan karier Anda.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a href="/">
                <span className="inline-flex items-center gap-2 rounded-full font-bold text-base px-8 py-4 bg-white text-rose-600 hover:bg-white/90 shadow-2xl shadow-black/20 transition-all duration-300 hover:scale-105 group cursor-pointer">
                  Kembali ke Beranda
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SECTION HEADER
═══════════════════════════════════════════════════════════════ */

function SectionHeader({
  icon: Icon,
  title,
  subtitle,
  gradient,
  iconBg,
}: {
  icon: typeof FileText
  title: string
  subtitle: string
  gradient: string
  iconBg: string
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6">
      <div className="space-y-3 flex-1">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-2xl ${iconBg} transition-transform duration-300`}>
            <Icon className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </div>
        <p className="text-muted-foreground text-base max-w-lg">{subtitle}</p>
      </div>
      <div className={`h-[2px] w-full sm:flex-1 bg-gradient-to-r ${gradient} opacity-20 rounded-full`} />
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════
   PRODUCT CARD — Modern glassmorphism card
═══════════════════════════════════════════════════════════════ */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ProductCard({ product }: { product: any }) {
  const config = getTypeConfig(product.type)
  const TypeIcon = config.icon

  return (
    <Card className={`relative flex flex-col h-full bg-background/70 dark:bg-card/70 backdrop-blur-sm border-border/50 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${config.accentGlow} group`}>
      {/* Top accent gradient line */}
      <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${config.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Shine sweep on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent -z-0 pointer-events-none" />

      {/* Image banner */}
      {product.imageUrl && (
        <div className="relative w-full h-56 overflow-hidden bg-slate-100 dark:bg-zinc-800/50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageUrl}
            alt={product.title}
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          {/* Multi-layer gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

          {/* Badge on image */}
          <div className="absolute top-4 left-4">
            <span className={`inline-flex items-center gap-1.5 rounded-full ${config.badgeBg} ${config.badgeText} px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur-xl border border-white/10 shadow-lg`}>
              <TypeIcon className="w-3 h-3" />
              {config.label}
            </span>
          </div>

          {/* Price tag floating on image */}
          <div className="absolute bottom-4 right-4">
            <span className="inline-flex items-center rounded-xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl px-3.5 py-2 shadow-lg border border-white/20 dark:border-white/10">
              <span className="font-serif font-black text-lg text-foreground leading-none">
                {product.price > 0
                  ? `Rp ${product.price.toLocaleString('id-ID')}`
                  : 'Gratis'}
              </span>
            </span>
          </div>
        </div>
      )}

      <CardHeader className="relative pb-2 pt-5">
        {/* No-image fallback: show badge + price */}
        {!product.imageUrl && (
          <div className="flex items-center justify-between mb-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full ${config.badgeBg} ${config.badgeText} px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider`}>
              <TypeIcon className="w-3 h-3" />
              {config.label}
            </span>
            <span className="font-serif font-black text-xl text-foreground">
              {product.price > 0
                ? `Rp ${product.price.toLocaleString('id-ID')}`
                : 'Gratis'}
            </span>
          </div>
        )}

        <CardTitle className="font-serif text-xl leading-snug group-hover:text-primary transition-colors duration-300">
          {product.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-4 pb-2">
        <CardDescription className="text-sm leading-relaxed line-clamp-3 text-muted-foreground">
          {product.description}
        </CardDescription>

        {/* Event date */}
        {product.event_date && (
          <div className="flex items-start gap-3 p-3.5 bg-pink-50/60 dark:bg-pink-950/20 rounded-2xl border border-pink-200/50 dark:border-pink-800/30">
            <div className="p-1.5 rounded-lg bg-pink-100 dark:bg-pink-900/40 text-pink-600 dark:text-pink-400 shrink-0 mt-0.5">
              <Clock className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-pink-700 dark:text-pink-300 uppercase tracking-wider mb-0.5">
                Jadwal Event
              </span>
              <span className="text-sm text-foreground font-medium leading-snug">
                {new Date(product.event_date).toLocaleString('id-ID', {
                  dateStyle: 'full',
                  timeStyle: 'short',
                })}
              </span>
            </div>
          </div>
        )}

        {/* Price for no-image cards — already shown in header; for image cards show here too with context */}
        {product.imageUrl && (
          <div className="flex items-center gap-2">
            <span className="font-serif font-extrabold text-2xl text-foreground">
              {product.price > 0
                ? `Rp ${product.price.toLocaleString('id-ID')}`
                : 'Gratis'}
            </span>
            {product.price === 0 && (
              <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 border-0 text-[10px] font-bold uppercase tracking-wider">
                Free
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-3 pb-6 px-6">
        <CheckoutButton productId={product.id} price={product.price} productType={product.type} />
      </CardFooter>
    </Card>
  )
}

/* ═══════════════════════════════════════════════════════════════
   EMPTY STATE
═══════════════════════════════════════════════════════════════ */

function EmptyState({
  icon: Icon,
  message,
  sub,
}: {
  icon: typeof FileText
  message: string
  sub: string
}) {
  return (
    <div className="col-span-full py-24 text-center border-2 border-dashed border-border/40 rounded-3xl text-muted-foreground bg-background/50 dark:bg-card/30 backdrop-blur-sm relative overflow-hidden">
      {/* Subtle blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-gradient-to-r from-rose-500/5 to-pink-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 space-y-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-50 dark:bg-rose-950/30 flex items-center justify-center">
          <Icon className="w-7 h-7 text-rose-300 dark:text-rose-700" />
        </div>
        <p className="text-lg font-semibold text-foreground/70">{message}</p>
        <p className="text-sm text-muted-foreground">{sub}</p>
      </div>
    </div>
  )
}
