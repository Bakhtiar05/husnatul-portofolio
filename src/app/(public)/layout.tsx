import Link from 'next/link'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col selection:bg-primary/20 selection:text-primary">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-950/60 transition-colors duration-300">
        <div className="container flex h-16 items-center justify-between mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-6 md:gap-10">
            <Link href="/" className="flex items-center space-x-2 group">
              <span className="inline-block font-extrabold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-600 dark:from-rose-400 dark:to-pink-500 transition-transform group-hover:scale-105 duration-300">
                Husnatul.
              </span>
            </Link>
            <nav className="hidden md:flex gap-6">
              <Link
                href="/"
                className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                About
              </Link>
              <Link
                href="/products"
                className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                Products & Events
              </Link>
              <Link
                href="/track"
                className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                Track Order
              </Link>
            </nav>
          </div>
          <div className="flex items-center justify-end space-x-4">
            <nav className="flex items-center space-x-2">
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
      <footer className="border-t border-border/40 py-8 bg-slate-50/50 dark:bg-zinc-900/20">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row mx-auto px-4 sm:px-8">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by <span className="font-semibold text-foreground">Husnatul Fadilah</span>. Empowering job seekers to build a better future.
            <span className="mx-2">•</span>
            <Link href="/login" className="hover:text-primary transition-colors">ayangcantikbanget</Link>
          </p>
        </div>
      </footer>
    </div>
  )
}
