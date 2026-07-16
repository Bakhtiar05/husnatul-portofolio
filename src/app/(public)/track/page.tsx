'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Search } from 'lucide-react'

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('')
  const router = useRouter()

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    if (!orderId.trim()) return
    
    // Redirect to the existing order tracking page
    router.push(`/order/${orderId.trim()}`)
  }

  return (
    <div className="container max-w-lg mx-auto py-24 px-4">
      <Card className="border-border/50 shadow-xl shadow-rose-500/5">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold">Track Your Order</CardTitle>
          <CardDescription className="text-base mt-2">
            Enter your Order ID to check your payment status or download your digital product.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleTrack} className="space-y-4">
            <div className="space-y-2">
              <Input 
                type="text" 
                placeholder="e.g. 123e4567-e89b-12d3-a456-426614174000" 
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full text-center py-6 text-sm"
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105"
            >
              <Search className="w-4 h-4 mr-2" />
              Track Order
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
