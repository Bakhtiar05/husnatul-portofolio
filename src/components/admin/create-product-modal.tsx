'use client'

import { useState } from 'react'
import { createProduct } from '@/app/actions/admin'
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
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function CreateProductModal() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [type, setType] = useState('DOCUMENT')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)
    setSuccess(false)
    
    const result = await createProduct(formData)
    
    setIsLoading(false)
    
    if (result?.error) {
      setError(result.error)
    } else {
      setSuccess(true)
      setTimeout(() => {
        setOpen(false)
        setSuccess(false)
      }, 2000)
    }
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    handleSubmit(formData)
  }

  return (
    <Dialog open={open} onOpenChange={(val) => {
      setOpen(val)
      if (!val) {
        setError(null)
        setSuccess(false)
      }
    }}>
      <DialogTrigger render={<Button />}>
        Create Product
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Product</DialogTitle>
          <DialogDescription>
            Create a new digital document or event for job seekers.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" placeholder="e.g. ATS-Friendly CV Template" required />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" placeholder="Describe the product..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Product Type</Label>
              <Select name="type" value={type} onValueChange={(val) => setType(val as string)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DOCUMENT">Document</SelectItem>
                  <SelectItem value="EVENT">Event</SelectItem>
                  <SelectItem value="SERVICE">Service (Review CV)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price (Rp)</Label>
              <Input id="price" name="price" type="number" min="0" placeholder="0 for free" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Cover / Banner Image (Max 10MB)</Label>
            <Input id="image" name="image" type="file" accept="image/*" required />
          </div>

          {type === 'DOCUMENT' && (
            <div className="space-y-2">
              <Label htmlFor="digital_file">Digital Product File (PDF/ZIP, Max 50MB)</Label>
              <Input id="digital_file" name="digital_file" type="file" required />
            </div>
          )}

          {type === 'EVENT' && (
            <div className="space-y-2">
              <Label htmlFor="event_date">Event Date & Time</Label>
              <Input id="event_date" name="event_date" type="datetime-local" required />
            </div>
          )}

          {error && <div className="text-red-500 text-sm font-medium p-3 bg-red-50 dark:bg-red-950/30 rounded-md border border-red-200 dark:border-red-900">{error}</div>}
          {success && <div className="text-emerald-500 text-sm font-medium p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-md border border-emerald-200 dark:border-emerald-900">Product created successfully!</div>}

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isLoading || success} className="bg-rose-500 hover:bg-rose-600 text-white">
              {isLoading ? 'Saving...' : success ? 'Saved!' : 'Save Product'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
