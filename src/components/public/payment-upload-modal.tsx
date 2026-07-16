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

  function onFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    handleSubmit(formData)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="w-full bg-rose-500 hover:bg-rose-600 text-white" />
        }
      >
        Upload Bukti Transfer
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Konfirmasi Pembayaran</DialogTitle>
          <DialogDescription>
            Silakan unggah bukti transfer sebesar Rp {amount.toLocaleString('id-ID')} dan isi data pengirim di bawah ini.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onFormSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="sender_name">Atas Nama Pengirim</Label>
            <Input id="sender_name" name="sender_name" type="text" placeholder="John Doe" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sender_bank">Bank / E-Wallet Pengirim</Label>
            <Input 
              id="sender_bank" 
              name="sender_bank" 
              type="text" 
              list="bank_options" 
              placeholder="Contoh: BCA / GoPay" 
              required 
            />
            <datalist id="bank_options">
              <option value="BCA" />
              <option value="Mandiri" />
              <option value="BNI" />
              <option value="BRI" />
              <option value="BSI" />
              <option value="CIMB Niaga" />
              <option value="Permata" />
              <option value="GoPay" />
              <option value="OVO" />
              <option value="DANA" />
              <option value="ShopeePay" />
              <option value="LinkAja" />
            </datalist>
          </div>
          <div className="space-y-2">
            <Label htmlFor="file">Bukti Transfer (Gambar)</Label>
            <Input id="file" name="file" type="file" accept="image/*" required />
          </div>
          
          {error && <div className="text-red-500 text-sm">{error}</div>}

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isLoading} className="bg-rose-500 hover:bg-rose-600 text-white">
              {isLoading ? 'Mengunggah...' : 'Kirim Bukti'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
