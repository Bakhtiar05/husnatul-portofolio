import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { VerifyPaymentModal } from '@/components/admin/verify-payment-modal'
import { SubmitReviewModal } from '@/components/admin/submit-review-modal'
import { getAdminSignedUrl } from '@/app/actions/admin'
import { FileDown, ExternalLink } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function AdminOrdersPage() {
  const supabase = await createClient()

  // Fetch Orders with profiles and payments, including product type
  const { data: orders } = await supabase
    .from('orders')
    .select(`
      *,
      products:product_id (title, price, type),
      payments (id, amount, proof_url, status, sender_name, sender_bank)
    `)
    .order('created_at', { ascending: false })

  // Pre-generate signed URLs for CVs to avoid await in map
  const cvUrls: Record<string, string> = {}
  if (orders) {
    await Promise.all(
      orders
        .filter(o => o.status === 'IN_REVIEW' && o.submitted_cv_url)
        .map(async (o) => {
          const result = await getAdminSignedUrl('user-cvs', o.submitted_cv_url)
          if (result.url) {
            cvUrls[o.id] = result.url
          }
        })
    )
  }

  const safeOrders = orders || []

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Orders & Payments</h2>
        <p className="text-muted-foreground mt-2">
          Manage incoming user orders and verify bank transfers.
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <TabsList className="bg-white/50 dark:bg-zinc-900/50 border shadow-sm">
            <TabsTrigger value="all">All Orders</TabsTrigger>
            <TabsTrigger value="document">Documents</TabsTrigger>
            <TabsTrigger value="event">Events</TabsTrigger>
            <TabsTrigger value="service">Services (Review CV)</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="mt-0">
          <OrderTable 
            orders={safeOrders} 
            cvUrls={cvUrls}
            title="All Recent Orders" 
            description="Orders that require payment verification will be highlighted here." 
          />
        </TabsContent>
        <TabsContent value="document" className="mt-0">
          <OrderTable 
            orders={safeOrders.filter(o => (o.products as any)?.type === 'DOCUMENT')} 
            cvUrls={cvUrls}
            title="Digital Document Orders" 
            description="Orders for downloadable templates and guides." 
          />
        </TabsContent>
        <TabsContent value="event" className="mt-0">
          <OrderTable 
            orders={safeOrders.filter(o => (o.products as any)?.type === 'EVENT')} 
            cvUrls={cvUrls}
            title="Event & Webinar Registrations" 
            description="Orders for upcoming events." 
          />
        </TabsContent>
        <TabsContent value="service" className="mt-0">
          <OrderTable 
            orders={safeOrders.filter(o => (o.products as any)?.type === 'SERVICE')} 
            cvUrls={cvUrls}
            title="Review CV Service Orders" 
            description="Manage and process CV review submissions." 
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function OrderTable({ orders, cvUrls, title, description }: { orders: any[], cvUrls: Record<string, string>, title: string, description: string }) {
  return (
    <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-border/50 shadow-sm">
      <CardHeader className="border-b border-border/50 pb-6 mb-4">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => {
              const payment = order.payments?.[0]
              const isPendingReview = order.status === 'PAYMENT_UNDER_REVIEW'
              const typeLabel = (order.products as any)?.type || 'UNKNOWN'
              
              return (
                <TableRow 
                  key={order.id} 
                  className={isPendingReview ? 'bg-amber-50/50 dark:bg-amber-950/20' : 'group'}
                >
                  <TableCell className="font-medium text-muted-foreground">
                    {order.id.slice(0, 8)}...
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-foreground">{order.customer_name}</div>
                      <div className="text-xs text-muted-foreground">{order.customer_email}</div>
                      {order.customer_whatsapp && (
                        <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
                          WA: {order.customer_whatsapp}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <div className="truncate font-medium text-foreground" title={(order.products as any)?.title}>
                      {(order.products as any)?.title}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mt-0.5">
                      {typeLabel}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-rose-600 dark:text-rose-400">
                    Rp {order.total_amount?.toLocaleString('id-ID') || (order.products as any)?.price.toLocaleString('id-ID')}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={order.status === 'COMPLETED' ? 'default' : isPendingReview ? 'secondary' : 'outline'}
                      className={
                        order.status === 'COMPLETED' 
                          ? 'bg-emerald-500 hover:bg-emerald-600' 
                          : isPendingReview
                            ? 'bg-amber-200 text-amber-900 hover:bg-amber-300 dark:bg-amber-900 dark:text-amber-100'
                            : 'bg-slate-100 dark:bg-zinc-800'
                      }
                    >
                      {order.status.replace(/_/g, ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {isPendingReview && payment ? (
                      <VerifyPaymentModal 
                        orderId={order.id} 
                        paymentId={payment.id}
                        proofUrl={payment.proof_url}
                        senderName={payment.sender_name}
                        senderBank={payment.sender_bank}
                      />
                    ) : order.status === 'IN_REVIEW' ? (
                      <div className="flex flex-col gap-2 items-end">
                        {order.submitted_cv_url && cvUrls[order.id] && (
                          <a 
                            href={cvUrls[order.id]} 
                            target="_blank" 
                            rel="noreferrer"
                            className="text-xs flex items-center gap-1 text-blue-600 hover:underline"
                          >
                            <FileDown className="w-3 h-3" /> Download User CV
                          </a>
                        )}
                        {order.submitted_cv_link && (
                          <a 
                            href={order.submitted_cv_link} 
                            target="_blank" 
                            rel="noreferrer"
                            className="text-xs flex items-center gap-1 text-blue-600 hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" /> Open Docs Link
                          </a>
                        )}
                        <SubmitReviewModal orderId={order.id} />
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">No action</span>
                    )}
                  </TableCell>
                </TableRow>
              )
            })}
            
            {orders.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No orders found in this category.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
