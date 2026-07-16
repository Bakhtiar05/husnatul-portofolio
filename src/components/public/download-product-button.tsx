'use client'

import { useState } from 'react'
import { getSignedUrl, getReviewedCVSignedUrl } from '@/app/actions/public'
import { Button } from '@/components/ui/button'

export function DownloadProductButton({ orderId, isReview = false }: { orderId: string, isReview?: boolean }) {
  const [isLoading, setIsLoading] = useState(false)

  async function handleDownload() {
    setIsLoading(true)
    const result = isReview ? await getReviewedCVSignedUrl(orderId) : await getSignedUrl(orderId)
    setIsLoading(false)

    if (result?.error) {
      alert(result.error)
    } else if (result?.url) {
      // Trigger download
      window.open(result.url, '_blank')
    }
  }

  return (
    <Button 
      className="w-full bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/20" 
      onClick={handleDownload}
      disabled={isLoading}
    >
      {isLoading ? 'Preparing Download...' : isReview ? 'Download Reviewed CV' : 'Download File'}
    </Button>
  )
}
