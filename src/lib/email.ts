import emailjs from '@emailjs/browser'
export interface OrderEmailInput {
  full_name: string
  email: string
  message?: string
  format: 'hardcopy' | 'ebook' | 'both'
  payment_method: string
}

export async function sendOrderEmail(data: OrderEmailInput) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJS is not configured')
  }
  await emailjs.send(serviceId, templateId, {
    from_name: data.full_name,
    from_email: data.email,
    message: data.message || '',
    format: data.format,
    payment_method: data.payment_method
  }, {
    publicKey
  })
}
