'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { checkout } from '@/app/actions/public'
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

export function CheckoutButton({ productId, price, productType = 'DOCUMENT' }: { productId: string, price: number, productType?: string }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submissionType, setSubmissionType] = useState<'FILE' | 'LINK'>('FILE')

  async function handleCheckout(formData: FormData) {
    setIsLoading(true)
    setError(null)

    // For SERVICE products, ensure they provided either a file or a link
    if (productType === 'SERVICE') {
      const cvFile = formData.get('cv_file') as File | null
      const cvLink = formData.get('cv_link') as string
      if (submissionType === 'FILE' && (!cvFile || cvFile.size === 0)) {
        setError('Please upload your CV (PDF).')
        setIsLoading(false)
        return
      }
      if (submissionType === 'LINK' && !cvLink) {
        setError('Please provide a Google Docs link.')
        setIsLoading(false)
        return
      }
    }
    
    // Add productId to formData so action can use it
    formData.append('productId', productId)

    const result = await checkout(formData)
    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    } else if (result?.orderId) {
      router.push(`/order/${result.orderId}`)
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    handleCheckout(formData)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105" />
        }
      >
        {price > 0 ? 'Beli Sekarang' : 'Daftar / Ambil Gratis'}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Complete Your Request</DialogTitle>
          <DialogDescription>
            Please provide your details. The download/payment link will be linked to this email.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" type="text" required placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" name="email" type="email" required placeholder="john@example.com" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp Number</Label>
            <Input id="whatsapp" name="whatsapp" type="tel" required placeholder="081234567890" />
            <p className="text-xs text-muted-foreground">Required for event coordination or fast support.</p>
          </div>
          
          {productType === 'SERVICE' && (
            <div className="space-y-4 pt-4 border-t">
              <div>
                <Label className="text-base font-semibold">Submit your CV for review</Label>
                <div className="flex gap-4 mt-2">
                  <Label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="submission_type" 
                      value="FILE" 
                      checked={submissionType === 'FILE'} 
                      onChange={() => setSubmissionType('FILE')} 
                    />
                    Upload PDF
                  </Label>
                  <Label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="submission_type" 
                      value="LINK" 
                      checked={submissionType === 'LINK'} 
                      onChange={() => setSubmissionType('LINK')} 
                    />
                    Google Docs Link
                  </Label>
                </div>
              </div>
              
              {submissionType === 'FILE' && (
                <div className="space-y-2">
                  <Label htmlFor="cv_file">Upload CV (PDF, Max 5MB)</Label>
                  <Input id="cv_file" name="cv_file" type="file" accept=".pdf" />
                </div>
              )}

              {submissionType === 'LINK' && (
                <div className="space-y-2">
                  <Label htmlFor="cv_link">Google Docs Link</Label>
                  <Input id="cv_link" name="cv_link" type="url" placeholder="https://docs.google.com/document/d/..." />
                  <p className="text-xs text-muted-foreground">Make sure the link is accessible (Anyone with the link can view).</p>
                </div>
              )}
            </div>
          )}
          
          {error && <div className="text-red-500 text-sm">{error}</div>}

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isLoading} className="bg-rose-500 hover:bg-rose-600 text-white">
              {isLoading ? 'Memproses...' : 'Lanjutkan Pesanan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
