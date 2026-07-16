import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  LogOut,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-zinc-950 overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-zinc-900 border-r border-border/50 flex flex-col transition-all duration-300 relative z-20">
        <div className="h-16 flex items-center px-6 border-b border-border/50">
          <Link href="/ayangcantikbanget" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-600">
              Admin
            </span>
            Panel
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <Link href="/ayangcantikbanget">
            <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-rose-50 dark:hover:bg-rose-950/30">
              <LayoutDashboard className="mr-3 h-5 w-5" />
              Overview
            </Button>
          </Link>
          <Link href="/ayangcantikbanget/products">
            <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-rose-50 dark:hover:bg-rose-950/30">
              <Package className="mr-3 h-5 w-5" />
              Products
            </Button>
          </Link>
          <Link href="/ayangcantikbanget/orders">
            <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-rose-50 dark:hover:bg-rose-950/30">
              <ShoppingCart className="mr-3 h-5 w-5" />
              Orders
            </Button>
          </Link>
        </div>

        <div className="p-4 border-t border-border/50">
          <div className="flex items-center gap-3 px-2 py-3 rounded-xl bg-slate-100 dark:bg-zinc-800/50 mb-4">
            <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center text-rose-600 dark:text-rose-400 font-bold">
              {user.email?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">{user.email}</p>
              <p className="text-xs text-muted-foreground">Administrator</p>
            </div>
          </div>
          <Link href="/api/auth/logout">
            <Button variant="outline" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 border-red-200 dark:border-red-900/30">
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex-shrink-0 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-border/50 flex items-center justify-between px-8 z-10">
          <div className="flex items-center text-sm text-muted-foreground">
            <span className="hover:text-foreground cursor-pointer transition-colors">Dashboard</span>
            <ChevronRight className="mx-2 h-4 w-4" />
            <span className="font-medium text-foreground">View</span>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-8 relative">
          {/* Subtle Decorative Gradient */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-rose-500/5 to-pink-500/5 blur-3xl rounded-full -z-10 pointer-events-none" />
          
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>

    </div>
  )
}
