import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Check, Book, Smartphone, Wallet, Bitcoin, DollarSign, CreditCard } from 'lucide-react';
import { sendOrderEmail } from '../lib/email';
type PaymentMethod = 'paypal' | 'cashapp' | 'bitcoin' | 'venmo' | 'zelle';
export function Checkout() {
  const [format, setFormat] = useState<'hardcopy' | 'ebook' | 'both'>('hardcopy');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('paypal');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    // Simulate API call
    try {
      const form = e.currentTarget as HTMLFormElement;
      const fd = new FormData(form);
      const full_name = String(fd.get('full_name') || '');
      const email = String(fd.get('email') || '');
      const message = String(fd.get('message') || '');
      await sendOrderEmail({
        full_name,
        email,
        message,
        format,
        payment_method: paymentMethod
      });
      setIsSubmitting(false);
      setIsSuccess(true);
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMessage(err?.message || 'Failed to submit order');
    }
  };
  if (isSuccess) {
    return <section id="checkout" className="py-24 px-4 bg-white">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div initial={{
          scale: 0.9,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} className="bg-[#E6E6FA]/30 p-12 rounded-3xl">
            <div className="w-20 h-20 bg-[#E6E6FA] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-stone-800" />
            </div>
            <h2 className="text-3xl font-serif text-stone-900 mb-4">
              Order Received!
            </h2>
            <p className="text-stone-600 text-lg mb-8">
              Thank you for your order! I'll email you the payment address for
              your selected payment method shortly. Once payment is received,
              your book will be on its way. Thank you for supporting independent
              writing!
            </p>
            <Button onClick={() => setIsSuccess(false)} variant="outline">
              Return to Home
            </Button>
          </motion.div>
        </div>
      </section>;
  }
  const paymentMethods = [{
    id: 'paypal' as PaymentMethod,
    name: 'PayPal',
    icon: Wallet
  }, {
    id: 'cashapp' as PaymentMethod,
    name: 'Cash App',
    icon: DollarSign
  }, {
    id: 'bitcoin' as PaymentMethod,
    name: 'Bitcoin',
    icon: Bitcoin
  }, {
    id: 'venmo' as PaymentMethod,
    name: 'Venmo',
    icon: CreditCard
  }, {
    id: 'zelle' as PaymentMethod,
    name: 'Zelle',
    icon: Wallet
  }];
  return <section id="checkout" className="py-24 px-4 bg-white">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">
            Get Your Copy
          </h2>
          <p className="text-stone-600">
            Choose your preferred format and payment method.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Format Selection */}
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-stone-900 mb-4">
              Select Format
            </h3>

            <div className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${format === 'hardcopy' ? 'border-[#FFB6C1] bg-[#FFB6C1]/10' : 'border-stone-100 hover:border-stone-200'}`} onClick={() => setFormat('hardcopy')}>
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Book className="w-6 h-6 text-stone-700" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-stone-900">
                      Hard Copy
                    </h3>
                    <p className="text-sm text-stone-500">
                      Physical book shipped to you. Fee covers delivery.
                    </p>
                  </div>
                </div>
                <span className="font-serif text-xl font-bold text-stone-900">
                  $100
                </span>
              </div>
            </div>

            <div className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${format === 'ebook' ? 'border-[#FFB6C1] bg-[#FFB6C1]/10' : 'border-stone-100 hover:border-stone-200'}`} onClick={() => setFormat('ebook')}>
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Smartphone className="w-6 h-6 text-stone-700" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-stone-900">
                      E-Book
                    </h3>
                    <p className="text-sm text-stone-500">
                      E-Book will be sent to your email
                    </p>
                  </div>
                </div>
                <span className="font-serif text-xl font-bold text-stone-900">
                  $50
                </span>
              </div>
            </div>

            <div className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${format === 'both' ? 'border-[#FFB6C1] bg-[#FFB6C1]/10' : 'border-stone-100 hover:border-stone-200'}`} onClick={() => setFormat('both')}>
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <div className="flex -space-x-2">
                      <Book className="w-5 h-5 text-stone-700" />
                      <Smartphone className="w-5 h-5 text-stone-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-stone-900">
                      Bundle (Best Value)
                    </h3>
                    <p className="text-sm text-stone-500">Get both formats</p>
                  </div>
                </div>
                <span className="font-serif text-xl font-bold text-stone-900">
                  $120
                </span>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="mt-8">
              <h3 className="text-lg font-medium text-stone-900 mb-4">
                Select Payment Method
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {paymentMethods.map(method => <div key={method.id} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-[#E6E6FA] bg-[#E6E6FA]/20' : 'border-stone-100 hover:border-stone-200'}`} onClick={() => setPaymentMethod(method.id)}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        <method.icon className="w-5 h-5 text-stone-700" />
                      </div>
                      <span className="font-medium text-stone-900">
                        {method.name}
                      </span>
                    </div>
                  </div>)}
              </div>
            </div>

            {/* Payment Instructions */}
            <div className="bg-stone-50 p-6 rounded-2xl mt-6">
              <h4 className="font-medium text-stone-900 mb-4">How It Works</h4>
              <ol className="list-decimal list-inside space-y-3 text-sm text-stone-600">
                <li>Select your preferred format and payment method</li>
                <li>Fill out the order form with your details</li>
                <li>Submit your order</li>
                <li>Receive payment instructions via email</li>
                <li>Complete payment and get your book!</li>
              </ol>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-stone-200/50 border border-stone-100">
            <h3 className="text-2xl font-serif text-stone-900 mb-6">
              Complete Your Order
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input name="full_name" label="Full Name" placeholder="John Doe" required />
              <Input name="email" label="Email Address" type="email" placeholder="john@example.com" required />

              {/* Order Summary */}
              <div className="bg-stone-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Format:</span>
                  <span className="font-medium text-stone-900">
                    {format === 'hardcopy' ? 'Hard Copy' : format === 'ebook' ? 'E-Book' : 'Bundle'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Payment Method:</span>
                  <span className="font-medium text-stone-900 capitalize">
                    {paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-stone-200">
                  <span className="text-stone-600">Total:</span>
                  <span className="font-serif text-lg font-bold text-stone-900">
                    $
                    {format === 'hardcopy' ? '100' : format === 'ebook' ? '50' : '120'}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-stone-700">
                  Message (Optional)
                </label>
                <textarea name="message" className="flex min-h-[100px] w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2" placeholder="Any special notes or questions..." />
              </div>

              <Button type="submit" fullWidth size="lg" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Submit Order'}
              </Button>
              {errorMessage && <p className="text-sm text-red-500 text-center">{errorMessage}</p>}

              <p className="text-xs text-center text-stone-400 mt-4">
                Payment instructions will be sent to your email. Hard copy fee covers delivery. Your information is never shared.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>;
}
