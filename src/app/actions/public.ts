'use server'

import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

// We use the Service Role key for all guest operations to bypass RLS safely from the server.
function getAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function checkout(formData: FormData) {
  const supabase = getAdminClient()
  
  const productId = formData.get('productId') as string
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const whatsapp = formData.get('whatsapp') as string
  const cvFile = formData.get('cv_file') as File | null
  const cvLink = formData.get('cv_link') as string | null

  // Fetch product base price
  const { data: product, error: productError } = await supabase
    .from('products')
    .select('price')
    .eq('id', productId)
    .single()

  if (productError || !product) {
    return { error: 'Failed to fetch product details.' }
  }

  // Generate unique code (1-999)
  const uniqueCode = Math.floor(Math.random() * 999) + 1
  const totalAmount = product.price + uniqueCode

  let submitted_cv_url = null
  if (cvFile && cvFile.size > 0) {
    if (cvFile.size > 5 * 1024 * 1024) {
      return { error: 'CV file must be less than 5MB.' }
    }
    const fileExt = cvFile.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random()}.${fileExt}`
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('user-cvs')
      .upload(`submissions/${fileName}`, cvFile)

    if (uploadError) {
      return { error: 'Failed to upload CV: ' + uploadError.message }
    }
    submitted_cv_url = uploadData.path
  }

  // Insert PENDING_PAYMENT order
  const { data, error } = await supabase
    .from('orders')
    .insert({
      customer_name: name,
      customer_email: email,
      customer_whatsapp: whatsapp,
      product_id: productId,
      total_amount: totalAmount,
      submitted_cv_url,
      submitted_cv_link: cvLink || null,
      status: 'PENDING_PAYMENT'
    })
    .select('id')
    .single()

  if (error) {
    return { error: 'Failed to create order: ' + error.message }
  }

  return { orderId: data.id }
}

export async function uploadPaymentProof(formData: FormData) {
  const supabase = getAdminClient()

  const orderId = formData.get('order_id') as string
  const amount = parseFloat(formData.get('amount') as string)
  const file = formData.get('file') as File
  const senderName = formData.get('sender_name') as string
  const senderBank = formData.get('sender_bank') as string

  if (!file || file.size === 0) {
    return { error: 'No file uploaded' }
  }

  // Validate order exists and is PENDING_PAYMENT
  const { data: order, error: orderCheckError } = await supabase
    .from('orders')
    .select('id, status')
    .eq('id', orderId)
    .single()
    
  if (orderCheckError || !order || order.status !== 'PENDING_PAYMENT') {
    return { error: 'Invalid order or order is not pending payment.' }
  }

  // Upload to payment-proofs bucket
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random()}.${fileExt}`
  const filePath = `guests/${orderId}/${fileName}`

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('payment-proofs')
    .upload(filePath, file)

  if (uploadError) {
    return { error: 'Failed to upload payment proof: ' + uploadError.message }
  }

  // Insert payment record
  const { error: paymentError } = await supabase.from('payments').insert({
    order_id: orderId,
    amount: amount,
    proof_url: uploadData.path,
    sender_name: senderName,
    sender_bank: senderBank,
    status: 'PENDING_VERIFICATION'
  })

  if (paymentError) {
    return { error: 'Failed to record payment' }
  }

  // Update order status
  const { error: orderUpdateError } = await supabase
    .from('orders')
    .update({ status: 'PAYMENT_UNDER_REVIEW' })
    .eq('id', orderId)

  if (orderUpdateError) {
    return { error: 'Failed to update order status' }
  }

  revalidatePath(`/order/${orderId}`)
  return { success: true }
}

export async function getSignedUrl(orderId: string) {
  const supabase = getAdminClient()

  // Check if order is COMPLETED
  const { data: order } = await supabase
    .from('orders')
    .select('status, product_id, products(file_url)')
    .eq('id', orderId)
    .single()

  if (!order || order.status !== 'COMPLETED') {
    return { error: 'Order is not yet completed or verified.' }
  }

  // @ts-ignore
  const fileUrl = order.products?.file_url

  if (!fileUrl) {
    return { error: 'File not found' }
  }

  const { data: signedUrlData, error: signedUrlError } = await supabase.storage
    .from('digital-products')
    .createSignedUrl(fileUrl, 300) // 5 minutes

  if (signedUrlError) {
    return { error: 'Failed to generate download link: ' + signedUrlError.message }
  }

  return { url: signedUrlData.signedUrl }
}

export async function getReviewedCVSignedUrl(orderId: string) {
  const supabase = getAdminClient()

  // Verify order is COMPLETED
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('status, reviewed_cv_url')
    .eq('id', orderId)
    .single()

  if (orderError || !order) return { error: 'Order not found' }
  if (order.status !== 'COMPLETED') return { error: 'Order is not completed yet' }
  if (!order.reviewed_cv_url) return { error: 'No reviewed CV found' }

  // Generate signed url (valid for 5 minutes)
  const { data, error } = await supabase.storage
    .from('reviewed-cvs')
    .createSignedUrl(order.reviewed_cv_url, 60 * 5)

  if (error) return { error: 'Failed to generate download link' }

  return { url: data.signedUrl }
}
