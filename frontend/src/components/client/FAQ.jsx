import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What types of properties do you offer?",
    answer: "We offer a curated selection of properties including NA sanctioned plots, luxury independent houses, and modern flats tailored to elevate your lifestyle."
  },
  {
    question: "Are your properties Vastu compliant?",
    answer: "Absolutely. We deeply value tradition and harmony. Most of our residential projects are designed adhering to Vastu Shastra principles to ensure a flow of positive energy."
  },
  {
    question: "Do you assist with home loans?",
    answer: "Yes, we have strong partnerships with leading nationalized and private banks. Our dedicated advisory team will guide you seamlessly through the entire home loan process."
  },
  {
    question: "How can I schedule a site visit?",
    answer: "Scheduling a visit is simple! Just fill out the contact form on our website, drop us a WhatsApp message, or call our support directly. We will arrange a personalized tour at your convenience."
  },
  {
    question: "What makes Shri Siddhivinayak Developers different?",
    answer: "With nearly two decades of trust, we prioritize transparency, timely delivery, and premium build quality. We do not just build houses; we craft thriving communities."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 bg-white border border-slate-200 text-yellow-600 font-bold tracking-widest text-xs uppercase rounded-full mb-4 shadow-sm">
              Got Questions?
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about our properties, services, and how we make your journey to a new home effortless.
            </p>
          </motion.div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                activeIndex === index 
                  ? "bg-white shadow-lg border-yellow-200 shadow-yellow-500/5" 
                  : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-md"
              }`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none group"
                onClick={() => toggleAccordion(index)}
              >
                <span className={`text-lg font-bold transition-colors duration-300 ${activeIndex === index ? "text-slate-900" : "text-slate-700 group-hover:text-slate-900"}`}>
                  {faq.question}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ml-4 transition-colors duration-300 ${activeIndex === index ? "bg-yellow-50" : "bg-slate-50 group-hover:bg-slate-100"}`}>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180 text-yellow-600" : "text-slate-400 group-hover:text-slate-600"
                    }`}
                  />
                </div>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed pt-2">
                      <p className="border-t border-slate-100 pt-4 mt-2">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
