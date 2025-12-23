import React from 'react';
import { Hero } from './components/Hero';
import { AboutBook } from './components/AboutBook';
import { WhyDifferent } from './components/WhyDifferent';
import { WhatYoullLearn } from './components/WhatYoullLearn';
import { Testimonials } from './components/Testimonials';
import { Checkout } from './components/Checkout';
import { SupportAuthor } from './components/SupportAuthor';
import { FinalCTA } from './components/FinalCTA';
export function App() {
  return <main className="w-full min-h-screen bg-white overflow-x-hidden">
      <Hero />
      <AboutBook />
      <WhyDifferent />
      <WhatYoullLearn />
      <Testimonials />
      <Checkout />
      <SupportAuthor />
      <FinalCTA />

      <footer className="py-8 text-center text-stone-400 text-sm bg-stone-900 border-t border-stone-800">
        <p>
          &copy; {new Date().getFullYear()} Relationship Guide. All rights
          reserved.
        </p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:text-stone-300 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-stone-300 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-stone-300 transition-colors">
            Contact
          </a>
        </div>
      </footer>
    </main>;
}