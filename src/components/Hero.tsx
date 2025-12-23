import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowRight, BookOpen } from 'lucide-react';
export function Hero() {
  const scrollToCheckout = () => {
    document.getElementById('checkout')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  const scrollToTestimonials = () => {
    document.getElementById('testimonials')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFDD0] to-white px-4 py-20">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[#FFB6C1]/20 blur-3xl" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-[#E6E6FA]/30 blur-3xl" />
        <div className="absolute bottom-[10%] left-[20%] w-[30%] h-[30%] rounded-full bg-[#FFDAB9]/20 blur-3xl" />
      </div>

      <div className="relative container mx-auto max-w-4xl text-center z-10">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        ease: 'easeOut'
      }}>
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-stone-600 uppercase bg-white/50 backdrop-blur-sm rounded-full border border-stone-200">
            A Guide to Meaningful Connection
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium text-stone-900 leading-[1.1] mb-8">
            Understand Her Heart.
            <br />
            <span className="italic text-stone-600">Transform Your Love.</span>
          </h1>

          <p className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            A brutally honest, deeply compassionate guide written by a woman for
            men who want to build real, lasting emotional intimacy. No games.
            Just truth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={scrollToCheckout} className="w-full sm:w-auto group">
              Get Your Copy Today
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>

            <Button variant="outline" size="lg" onClick={scrollToTestimonials} className="w-full sm:w-auto">
              Read What Readers Say
            </Button>
          </div>

          <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.5,
          duration: 1
        }} className="mt-12 flex items-center justify-center gap-2 text-sm text-stone-500">
            <BookOpen className="h-4 w-4" />
            <span>Available in Hard Copy & E-Book</span>
          </motion.div>
        </motion.div>
      </div>
    </section>;
}