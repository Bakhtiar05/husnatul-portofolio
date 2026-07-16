'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')
  
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'ADMIN' && user.email !== 'admin@husnatul.com') {
    throw new Error('Unauthorized: Admin access required')
  }
  return { supabase, user }
}

export async function createProduct(formData: FormData) {
  let supabase;
  try {
    const admin = await requireAdmin()
    supabase = admin.supabase
  } catch (err: any) {
    return { error: err.message }
  }

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const type = formData.get('type') as string
  const price = parseFloat(formData.get('price') as string)
  const image = formData.get('image') as File | null
  const digitalFile = formData.get('digital_file') as File | null
  const eventDate = formData.get('event_date') as string | null

  let image_url = null
  let file_url = null

  // Upload banner image to public-assets bucket
  if (image && image.size > 0) {
    if (image.size > 10 * 1024 * 1024) {
      return { error: 'Banner image must be less than 10MB.' }
    }
    const fileExt = image.name.split('.').pop()
    const fileName = `banners/${Date.now()}-${Math.random()}.${fileExt}`
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('public-assets')
      .upload(fileName, image)

    if (uploadError) {
      return { error: 'Failed to upload banner: ' + uploadError.message }
    }
    image_url = uploadData.path
  }

  // Upload digital product file to digital-products bucket (Secure)
  if (type === 'DOCUMENT' && digitalFile && digitalFile.size > 0) {
    if (digitalFile.size > 50 * 1024 * 1024) {
      return { error: 'Digital product file must be less than 50MB.' }
    }
    const fileExt = digitalFile.name.split('.').pop()
    const fileName = `files/${Date.now()}-${Math.random()}.${fileExt}`
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('digital-products')
      .upload(fileName, digitalFile)

    if (uploadError) {
      return { error: 'Failed to upload product file: ' + uploadError.message }
    }
    file_url = uploadData.path
  }

  const { error } = await supabase.from('products').insert({
    title,
    description,
    type,
    price,
    image_url,
    file_url,
    event_date: type === 'EVENT' ? (eventDate || null) : null,
  })

  if (error) {
    return { error: 'Failed to create product: ' + error.message }
  }

  revalidatePath('/ayangcantikbanget')
  revalidatePath('/products')
  return { success: true }
}

export async function verifyPayment(orderId: string, paymentId: string, action: 'APPROVE' | 'REJECT') {
  let supabase, user;
  try {
    const admin = await requireAdmin()
    supabase = admin.supabase
    user = admin.user
  } catch (err: any) {
    return { error: err.message }
  }

  if (action === 'APPROVE') {
    // Fetch order and product to know product type
    const { data: order } = await supabase.from('orders').select('product_id, products(type)').eq('id', orderId).single()
    // Typecast since Supabase returns joined table as any
    const productType = (order?.products as any)?.type || 'DOCUMENT'
    const newStatus = productType === 'SERVICE' ? 'IN_REVIEW' : 'COMPLETED'

    // 1. Update Payment
    const { error: paymentError } = await supabase
      .from('payments')
      .update({ status: 'VERIFIED', verified_by: user.id })
      .eq('id', paymentId)

    if (paymentError) return { error: 'Failed to verify payment' }

    // 2. Update Order
    const { error: orderError } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId)

    if (orderError) return { error: 'Failed to update order' }

  } else if (action === 'REJECT') {
    // 1. Update Payment
    await supabase
      .from('payments')
      .update({ status: 'REJECTED', verified_by: user.id })
      .eq('id', paymentId)

    // 2. Update Order to CANCELLED
    await supabase
      .from('orders')
      .update({ status: 'CANCELLED' })
      .eq('id', orderId)
  }

  revalidatePath('/ayangcantikbanget')
  return { success: true }
}

export async function getPaymentProofSignedUrl(path: string) {
  let supabase;
  try {
    const admin = await requireAdmin()
    supabase = admin.supabase
  } catch (err: any) {
    return { error: err.message }
  }

  // Admins can read all proofs based on our RLS
  const { data, error } = await supabase.storage
    .from('payment-proofs')
    .createSignedUrl(path, 60 * 5) // 5 minutes

  if (error) {
    return { error: error.message }
  }

  return { url: data.signedUrl }
}

export async function getAdminSignedUrl(bucket: string, path: string) {
  let supabase;
  try {
    const admin = await requireAdmin()
    supabase = admin.supabase
  } catch (err: any) {
    return { error: err.message }
  }

  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, 60 * 5) // 5 minutes

  if (error) {
    return { error: error.message }
  }

  return { url: data.signedUrl }
}

export async function submitReviewResult(formData: FormData) {
  let supabase, user;
  try {
    const admin = await requireAdmin()
    supabase = admin.supabase
    user = admin.user
  } catch (err: any) {
    return { error: err.message }
  }

  const orderId = formData.get('orderId') as string
  const file = formData.get('reviewed_file') as File

  if (!file || file.size === 0) return { error: 'File is required' }
  if (file.size > 5 * 1024 * 1024) return { error: 'File must be less than 5MB' }

  const fileExt = file.name.split('.').pop()
  const fileName = `reviews/${orderId}-${Date.now()}.${fileExt}`

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('reviewed-cvs')
    .upload(fileName, file)

  if (uploadError) return { error: 'Failed to upload review file' }

  const { error: updateError } = await supabase
    .from('orders')
    .update({ 
      reviewed_cv_url: uploadData.path,
      status: 'COMPLETED' 
    })
    .eq('id', orderId)

  if (updateError) return { error: 'Failed to update order status' }

  revalidatePath('/ayangcantikbanget')
  return { success: true }
}
