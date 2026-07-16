'use client'

import { useState } from 'react'
import { getSignedUrl } from '@/app/actions/public'
import { Button } from '@/components/ui/button'

export function DownloadProductButton({ productId }: { productId: string }) {
  const [isLoading, setIsLoading] = useState(false)

  async function handleDownload() {
    setIsLoading(true)
    const result = await getSignedUrl(productId)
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
      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" 
      onClick={handleDownload}
      disabled={isLoading}
    >
      {isLoading ? 'Preparing Download...' : 'Download File'}
    </Button>
  )
}
