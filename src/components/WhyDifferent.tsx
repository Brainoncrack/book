import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Brain, MessageCircle, Sparkles } from 'lucide-react';
const features = [{
  icon: Heart,
  title: 'Real Experience',
  description: 'Written from authentic, lived experience rather than abstract psychological theory.'
}, {
  icon: Brain,
  title: 'Mindset Shift',
  description: 'Moves beyond behavioral scripts to change how you fundamentally view partnership.'
}, {
  icon: MessageCircle,
  title: 'Emotional Intelligence',
  description: 'Learn the unspoken language of connection that creates deep safety and trust.'
}, {
  icon: Sparkles,
  title: 'Real-Life Application',
  description: 'Practical insights you can apply immediately to see changes in your relationship.'
}];
export function WhyDifferent() {
  return <section className="py-24 px-4 bg-[#E6E6FA]/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">
            Why This Book Is Different
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            A fresh perspective on modern relationships that cuts through the
            noise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => <motion.div key={feature.title} initial={{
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
        }} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#E6E6FA] rounded-xl flex items-center justify-center mb-6 text-stone-800">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-medium text-stone-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-stone-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>)}
        </div>
      </div>
    </section>;
}