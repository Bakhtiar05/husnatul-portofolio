'use client'

import { useState } from 'react'
import { submitReviewResult } from '@/app/actions/admin'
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
import { FileUp } from 'lucide-react'

export function SubmitReviewModal({ orderId }: { orderId: string }) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    formData.append('orderId', orderId)

    const result = await submitReviewResult(formData)
    
    setIsLoading(false)
    
    if (result?.error) {
      setError(result.error)
    } else {
      setOpen(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(val) => {
      setOpen(val)
      if (!val) setError(null)
    }}>
      <DialogTrigger render={
        <Button size="sm" variant="outline" className="text-emerald-600 border-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-950" />
      }>
        <FileUp className="w-4 h-4 mr-2" />
        Submit Result
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Submit Reviewed CV</DialogTitle>
          <DialogDescription>
            Upload the final reviewed PDF document. The customer will be able to download this from their tracking page.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="reviewed_file">Reviewed CV (PDF)</Label>
            <Input id="reviewed_file" name="reviewed_file" type="file" accept=".pdf" required />
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isLoading} className="bg-emerald-500 hover:bg-emerald-600 text-white">
              {isLoading ? 'Uploading...' : 'Complete Order'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
