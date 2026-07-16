import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, ShoppingCart, DollarSign, Activity } from 'lucide-react'

export default async function AdminDashboardOverview() {
  const supabase = await createClient()

  // Fetch metrics
  const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true })
  
  const { data: orders } = await supabase.from('orders').select('status, products(price)')
  
  const totalOrders = orders?.length || 0
  const pendingOrders = orders?.filter(o => o.status === 'PAYMENT_UNDER_REVIEW').length || 0
  
  const totalRevenue = orders
    ?.filter(o => o.status === 'COMPLETED')
    .reduce((sum, order) => sum + (Number((order.products as any)?.price) || 0), 0) || 0

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
        <p className="text-muted-foreground mt-2">
          Welcome back. Here is the latest summary of your digital store.
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              Rp {totalRevenue.toLocaleString('id-ID')}
            </div>
            <p className="text-xs text-muted-foreground mt-1">From completed orders</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {totalOrders}
            </div>
            <p className="text-xs text-muted-foreground mt-1">All time orders</p>
          </CardContent>
        </Card>

        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Action</CardTitle>
            <Activity className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {pendingOrders}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Payments under review</p>
          </CardContent>
        </Card>

        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Products</CardTitle>
            <Package className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {productCount || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Total digital resources</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Additional dashboard elements can go here later (Charts, Recent Activity etc) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground flex h-32 items-center justify-center border-2 border-dashed rounded-lg border-border/50">
              No recent activity to show.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
