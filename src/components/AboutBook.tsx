import React from 'react';
import { motion } from 'framer-motion';
export function AboutBook() {
  return <section className="py-24 px-4 bg-white">
      <div className="container mx-auto max-w-3xl">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">
            Not Another "Pickup Artist" Guide
          </h2>
          <div className="w-20 h-1 bg-[#FFB6C1] mx-auto rounded-full mb-8" />
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.2
      }} className="prose prose-lg prose-stone mx-auto text-stone-600 leading-relaxed">
          <p className="mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left first-letter:text-stone-900">
            Most relationship advice for men focuses on tactics, scripts, and
            manipulation. This book is different. It's written from the
            perspective of a woman who has seen the good, the bad, and the
            misunderstood in relationships.
          </p>
          <p className="mb-6">
            I wrote this because I saw too many good men struggling to connect,
            not because they didn't care, but because they didn't speak the
            language of emotional intimacy. They were trying to fix problems
            when their partners just wanted to be heard.
          </p>
          <p>
            This isn't a long, theoretical textbook. It's a short, impactful,
            and honest look at how women genuinely want to be treated. It's
            about shifting your mindset from "handling" her to truly
            understanding her.
          </p>
        </motion.div>
      </div>
    </section>;
}