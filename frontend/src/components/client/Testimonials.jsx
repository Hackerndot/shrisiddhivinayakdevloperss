import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Rajesh Kumar",
    thoughts: "Shri Siddhivinayak Developers made our dream of owning a home a reality. The process was smooth and transparent.",
  },
  {
    name: "Sneha Patil",
    thoughts: "The quality of construction and attention to detail is outstanding. Highly recommend their properties!",
  },
  {
    name: "Amit Desai",
    thoughts: "Professional team, timely possession, and prime locations. Very satisfied with our investment.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
          >
            What Our Clients Say
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow relative overflow-hidden group"
            >
              <Quote className="absolute top-4 right-4 text-yellow-500/10 w-24 h-24 transform -rotate-12 group-hover:scale-110 transition-transform duration-300" />
              <div className="relative z-10">
                <p className="text-slate-600 text-lg italic mb-6 leading-relaxed">
                  "{testimonial.thoughts}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 font-bold text-xl mr-4 uppercase">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold text-lg">{testimonial.name}</h4>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
