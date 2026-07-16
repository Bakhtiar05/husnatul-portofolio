import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import PublicLayout from '@/app/(public)/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PaymentUploadModal } from '@/components/public/payment-upload-modal'
import { DownloadProductButton } from '@/components/public/download-product-button'
import { CopyButton } from '@/components/public/copy-button'
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react'

// We need service role here to fetch the order details without RLS blocking it
function getAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export default async function OrderTrackingPage({ params }: { params: Promise<{ orderId: string }> }) {
  const supabase = getAdminClient()

  // In Next.js 15, params is a Promise that must be awaited
  const resolvedParams = await params
  const orderId = resolvedParams.orderId

  const { data: order, error } = await supabase
    .from('orders')
    .select('*, products(*)')
    .eq('id', orderId)
    .single()

  if (error || !order) {
    return (
      <PublicLayout>
        <div className="container mx-auto py-24 text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-2">Order Not Found</h1>
          <p className="text-muted-foreground">The tracking link might be invalid or expired.</p>
        </div>
      </PublicLayout>
    )
  }

  // @ts-ignore
  const product = order.products
  const totalAmountStr = order.total_amount?.toString() || product.price.toString()
  const basePriceStr = totalAmountStr.slice(0, -3)
  const uniqueCodeStr = totalAmountStr.slice(-3)

  return (
    <PublicLayout>
      <div className="container max-w-3xl mx-auto py-16 px-4">
        <div className="mb-8 text-center space-y-2">
          <h1 className="text-3xl font-bold">Order Tracking</h1>
          <p className="text-muted-foreground">Keep this URL to check your order status or download your file later.</p>
        </div>

        <Card className="overflow-hidden border-border/50 shadow-xl shadow-rose-500/5">
          <CardHeader className="bg-slate-50 dark:bg-zinc-900/50 border-b">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-xl mb-1">{product.title}</CardTitle>
                <CardDescription>Order ID: {order.id}</CardDescription>
              </div>
              <Badge variant="outline" className="px-3 py-1 font-semibold uppercase tracking-wider">
                {order.status.replace(/_/g, ' ')}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block text-muted-foreground mb-1">Customer Name</span>
                <span className="font-medium">{order.customer_name}</span>
              </div>
              <div>
                <span className="block text-muted-foreground mb-1">Customer Email</span>
                <span className="font-medium">{order.customer_email}</span>
              </div>
              <div>
                <span className="block text-muted-foreground mb-1">WhatsApp</span>
                <span className="font-medium">{order.customer_whatsapp || '-'}</span>
              </div>
              <div>
                <span className="block text-muted-foreground mb-1">Total Amount</span>
                <span className="font-medium text-rose-600 dark:text-rose-400">Rp {Number(totalAmountStr).toLocaleString('id-ID')}</span>
              </div>
              <div>
                <span className="block text-muted-foreground mb-1">Order Date</span>
                <span className="font-medium">{new Date(order.created_at).toLocaleDateString('id-ID')}</span>
              </div>
            </div>

            <div className="border-t pt-6 mt-6">
              {order.status === 'PENDING_PAYMENT' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500 font-medium bg-amber-50 dark:bg-amber-950/30 p-4 rounded-xl border border-amber-200 dark:border-amber-900/50">
                    <AlertCircle className="w-6 h-6 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold">Awaiting Payment</h3>
                      <p className="text-sm font-normal opacity-90 mt-1">
                        Mohon transfer <strong>TEPAT SESUAI NOMINAL</strong> di bawah ini (termasuk 3 digit terakhir). Kode unik ini wajib agar sistem kami dapat memverifikasi pembayaran Anda.
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 dark:bg-zinc-900/50 rounded-xl p-6 border border-border/50 text-center space-y-4 shadow-inner">
                    <div>
                      <h4 className="font-semibold text-lg text-foreground mb-1">Total Pembayaran</h4>
                      <div className="flex items-center justify-center gap-2">
                        <div className="text-4xl font-black text-rose-600 tracking-tight">
                          Rp {Number(basePriceStr).toLocaleString('id-ID')}.<span className="text-rose-900 bg-rose-200 px-1.5 py-0.5 rounded-md dark:text-rose-100 dark:bg-rose-900">{uniqueCodeStr}</span>
                        </div>
                        <CopyButton textToCopy={totalAmountStr} />
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <h4 className="font-medium text-foreground">Bank Transfer / QRIS</h4>
                      <p className="text-sm text-muted-foreground mb-2">Transfer ke rekening berikut:</p>
                      <div className="bg-white dark:bg-black p-4 rounded-lg inline-block border shadow-sm">
                        <div className="text-sm text-muted-foreground uppercase tracking-wider mb-1">BCA (Bank Central Asia)</div>
                        <div className="flex items-center justify-center gap-2">
                          <div className="text-2xl font-mono font-bold tracking-widest text-foreground">1234 5678 90</div>
                          <CopyButton textToCopy="1234567890" />
                        </div>
                        <div className="text-sm font-medium mt-1">a.n. Husnatul Fadilah</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <PaymentUploadModal orderId={order.id} amount={order.total_amount || product.price} />
                  </div>
                </div>
              )}

              {order.status === 'PAYMENT_UNDER_REVIEW' && (
                <div className="flex flex-col items-center justify-center py-10 text-center space-y-6 bg-blue-50/50 dark:bg-blue-950/10 rounded-xl border border-blue-100 dark:border-blue-900/30 shadow-inner px-4">
                  <div className="p-4 bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400 rounded-full animate-pulse shadow-sm">
                    <Clock className="w-12 h-12" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-2xl text-blue-950 dark:text-blue-50">Menunggu Verifikasi</h3>
                    <p className="text-sm text-blue-800/80 dark:text-blue-200/80 max-w-md mx-auto leading-relaxed">
                      Terima kasih! Pembayaran Anda sedang kami verifikasi. Proses ini mungkin memakan waktu beberapa saat.
                    </p>
                  </div>
                  
                  <div className="w-full max-w-md bg-white dark:bg-black p-6 rounded-xl border border-blue-200 dark:border-blue-900 shadow-sm space-y-4">
                    <div className="flex items-start gap-3 text-left">
                      <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">SANGAT PENTING: Simpan Order ID Anda</p>
                        <p className="text-xs text-muted-foreground mt-1">Anda wajib menyimpan kode ini untuk mengecek status pesanan dan mengunduh produk digital Anda nanti melalui menu <strong>Track Order</strong>.</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-100 dark:bg-zinc-900 rounded-lg border">
                      <code className="text-sm font-mono font-medium text-foreground truncate mr-2">{order.id}</code>
                      <CopyButton textToCopy={order.id} className="bg-white dark:bg-black shadow-sm" />
                    </div>
                  </div>
                </div>
              )}

              {order.status === 'IN_REVIEW' && (
                <div className="flex flex-col items-center justify-center py-10 text-center space-y-6 bg-pink-50/50 dark:bg-pink-950/10 rounded-xl border border-pink-100 dark:border-pink-900/30 shadow-inner px-4">
                  <div className="p-4 bg-pink-100 text-pink-600 dark:bg-pink-900/50 dark:text-pink-400 rounded-full animate-pulse shadow-sm">
                    <Clock className="w-12 h-12" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-2xl text-pink-950 dark:text-pink-50">Pembayaran Terverifikasi!</h3>
                    <p className="text-sm text-pink-800/80 dark:text-pink-200/80 max-w-md mx-auto leading-relaxed">
                      HR Expert kami sedang mereview CV Anda. Silakan cek kembali halaman ini secara berkala untuk melihat hasil review.
                    </p>
                  </div>
                </div>
              )}

              {order.status === 'COMPLETED' && (
                <div className="flex flex-col items-center justify-center py-4 space-y-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400 font-bold text-lg bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-full mb-2">
                    <CheckCircle2 className="w-6 h-6" />
                    Payment Verified
                  </div>
                  {product.type === 'DOCUMENT' ? (
                    <div className="w-full max-w-sm">
                      <DownloadProductButton orderId={order.id} />
                      <p className="text-xs text-muted-foreground mt-3">Link expires in 5 minutes. You can always regenerate it by reloading this page.</p>
                    </div>
                  ) : product.type === 'SERVICE' ? (
                    <div className="w-full max-w-sm">
                      <DownloadProductButton orderId={order.id} isReview={true} />
                      <p className="text-xs text-muted-foreground mt-3">Link expires in 5 minutes. You can always regenerate it by reloading this page.</p>
                    </div>
                  ) : (
                    <p className="text-sm">You have successfully registered for the event! We will contact you via email with the meeting details.</p>
                  )}
                </div>
              )}
            </div>

          </CardContent>
        </Card>
      </div>
    </PublicLayout>
  )
}
