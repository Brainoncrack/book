import React from 'react';
import { Button } from './ui/Button';
export function FinalCTA() {
  const scrollToCheckout = () => {
    document.getElementById('checkout')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="py-24 px-4 bg-stone-900 text-white text-center">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
          Ready to Change How You Love?
        </h2>
        <p className="text-stone-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Don't let another day go by wondering what she's thinking. Get the
          clarity and confidence you deserve.
        </p>
        <Button onClick={scrollToCheckout} size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
          Grab Your Copy Today
        </Button>
      </div>
    </section>;
}