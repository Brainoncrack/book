import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
const testimonials = [{
  quote: 'This book changed the way I approach relationships. I finally understand what I was missing.',
  author: 'Michael R.',
  role: 'Reader'
}, {
  quote: "I finally understand what women mean when they say 'emotional connection.' It clicked for me.",
  author: 'David K.',
  role: 'Reader'
}, {
  quote: 'Short, powerful, and eye-opening. No fluff, just real talk that hits home.',
  author: 'James T.',
  role: 'Reader'
}, {
  quote: "My wife actually asked me 'what changed?' after I read this. Best investment I've made.",
  author: 'Robert L.',
  role: 'Reader'
}, {
  quote: 'Honest and non-judgmental. It felt like advice from a wise friend, not a lecture.',
  author: 'Chris P.',
  role: 'Reader'
}];
export function Testimonials() {
  return <section id="testimonials" className="py-24 px-4 bg-[#FFFDD0]/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">
            Reader Stories
          </h2>
          <p className="text-stone-600">Real men, real results.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: index * 0.1
        }} className={`bg-white p-8 rounded-2xl shadow-sm border border-stone-100 relative ${index >= 3 ? 'lg:col-span-1.5 md:col-span-1' : ''}`}>
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#E6E6FA] opacity-50" />
              <p className="text-stone-700 mb-6 italic leading-relaxed relative z-10">
                "{t.quote}"
              </p>
              <div>
                <p className="font-medium text-stone-900">{t.author}</p>
                <p className="text-sm text-stone-500">{t.role}</p>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
}