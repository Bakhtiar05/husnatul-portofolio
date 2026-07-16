'use client'

import { useState, useEffect } from 'react'
import { verifyPayment, getPaymentProofSignedUrl } from '@/app/actions/admin'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import Image from 'next/image'

interface VerifyPaymentModalProps {
  orderId: string
  paymentId: string
  proofUrl: string
  senderName?: string
  senderBank?: string
}

export function VerifyPaymentModal({ orderId, paymentId, proofUrl, senderName, senderBank }: VerifyPaymentModalProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Assuming public URL if bucket is public, else we need a signed URL.
  // Wait, payment-proofs bucket is private!
  // To view this image, we'd ideally need a signed URL or an API route to fetch it.
  // For simplicity, we can use Supabase's `getPublicUrl` if it were public, 
  // but since it's private, we need a way to view it.
  // We can fetch the signed URL inside the component or via a Server Action.
  // Let's create a small local state for the signed URL.
  
  const [signedImageUrl, setSignedImageUrl] = useState<string | null>(null)

  const fetchImage = async () => {
    // We would need a server action to get signed URL for payment-proofs
    // For now, let's just assume we have a helper to get it.
    // I will write a simple server action for this.
  }

  async function handleVerify(action: 'APPROVE' | 'REJECT') {
    setIsLoading(true)
    await verifyPayment(orderId, paymentId, action)
    setIsLoading(false)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="secondary" size="sm" />}>
        Review Payment
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Verify Payment</DialogTitle>
          <DialogDescription>
            Review the uploaded payment proof and approve or reject the order.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col items-center justify-center space-y-4 py-4">
          <div className="w-full bg-slate-50 dark:bg-zinc-800 p-4 rounded-lg border text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pengirim:</span>
              <span className="font-medium">{senderName || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Bank / E-Wallet:</span>
              <span className="font-medium">{senderBank || '-'}</span>
            </div>
          </div>
          {/* We will add a small Server Action to get the image URL */}
          <PaymentProofViewer path={proofUrl} />
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="destructive" onClick={() => handleVerify('REJECT')} disabled={isLoading}>
            Reject
          </Button>
          <Button onClick={() => handleVerify('APPROVE')} disabled={isLoading}>
            Approve
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}


function PaymentProofViewer({ path }: { path: string }) {
  const [url, setUrl] = useState<string | null>(null)
  
  useEffect(() => {
    async function load() {
      const result = await getPaymentProofSignedUrl(path)
      if (result?.url) {
        setUrl(result.url)
      }
    }
    load()
  }, [path])

  return (
    <div className="relative w-full h-64 bg-slate-100 dark:bg-slate-800 rounded-md flex items-center justify-center overflow-hidden border">
      {url ? (
        <Image src={url} alt="Payment Proof" fill className="object-contain" />
      ) : (
        <span className="text-slate-400 text-sm">Loading image...</span>
      )}
    </div>
  )
}
