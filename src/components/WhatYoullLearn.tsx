import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import cover from '../public/cover.jpg';
const benefits = [{
  title: 'Understanding Emotional Needs',
  description: "Decode what she really means when she says she needs 'more connection' or 'support'."
}, {
  title: 'The Power of Small Actions',
  description: 'Discover how tiny, consistent gestures create more attraction than grand, occasional displays.'
}, {
  title: 'Communicating with Empathy',
  description: 'Learn to listen without fixing, validating her feelings in a way that diffuses conflict instantly.'
}, {
  title: 'Building Lasting Safety',
  description: 'Create the emotional environment where a woman feels safe enough to fully open her heart to you.'
}];
export function WhatYoullLearn() {
  return <section className="py-24 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -20
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }}>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">
              What You'll Discover Inside
            </h2>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              This book is a roadmap to the heart of a woman. It peels back the
              layers of confusion and frustration to reveal the simple truths
              about love and connection.
            </p>
            <div className="relative aspect-[4/5] w-full max-w-md bg-[#FFDAB9]/30 rounded-2xl overflow-hidden">
              <img src={cover} alt="Book Cover Preview" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            </div>
          </motion.div>

          <div className="space-y-8">
            {benefits.map((benefit, index) => <motion.div key={benefit.title} initial={{
            opacity: 0,
            x: 20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-6 h-6 text-[#FFB6C1]" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-stone-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>)}
          </div>
        </div>
      </div>
    </section>;
}
