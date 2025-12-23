import React from 'react';
import { Heart } from 'lucide-react';
export function SupportAuthor() {
  return <section className="py-20 px-4 bg-[#FFB6C1]/10">
      <div className="container mx-auto max-w-3xl text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Heart className="w-8 h-8 text-[#FFB6C1]" fill="#FFB6C1" />
        </div>
        <h2 className="text-2xl md:text-3xl font-serif text-stone-900 mb-6">
          Supporting Independent Voices
        </h2>
        <p className="text-stone-600 leading-relaxed mb-8">
          When you buy this book, you're not just getting advice—you're
          supporting a small, independent author who poured her heart into these
          pages. Your support allows me to keep writing, sharing, and helping
          others build meaningful connections.
        </p>
        <p className="font-serif italic text-stone-800 text-lg">
          Thank you for being part of this journey.
        </p>
      </div>
    </section>;
}