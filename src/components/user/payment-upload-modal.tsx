'use client'

import { useState } from 'react'
import { uploadPaymentProof } from '@/app/actions/public'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface PaymentUploadModalProps {
  orderId: string
  amount: number
}

export function PaymentUploadModal({ orderId, amount }: PaymentUploadModalProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)
    formData.append('order_id', orderId)
    formData.append('amount', amount.toString())
    
    const result = await uploadPaymentProof(formData)
    
    setIsLoading(false)
    if (result?.error) {
      setError(result.error)
    } else {
      setOpen(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">Upload Payment Proof</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Confirm Payment</DialogTitle>
          <DialogDescription>
            Please upload a screenshot or photo of your bank transfer proof for Rp {amount}.
          </DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="file">Payment Proof Image</Label>
            <Input id="file" name="file" type="file" accept="image/*" required />
          </div>
          
          {error && <div className="text-red-500 text-sm">{error}</div>}

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Uploading...' : 'Submit Proof'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
