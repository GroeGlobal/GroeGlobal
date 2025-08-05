import React from 'react';
import { motion } from 'framer-motion';
import { Search, Building2, Rocket, TrendingUp } from 'lucide-react';

const processSteps = [
  {
    icon: Search,
    title: "1. Discovery & Strategy",
    description: "We start with a deep-dive analysis of your brand, goals, and operational challenges to build a custom, data-driven growth blueprint.",
  },
  {
    icon: Building2,
    title: "2. Infrastructure Buildout",
    description: "Our team constructs your entire franchise operations engine—from legal frameworks and AI tools to training systems and marketing playbooks.",
  },
  {
    icon: Rocket,
    title: "3. Launch & Execution",
    description: "With the infrastructure in place, we manage the full execution: franchisee recruitment, onboarding, store buildouts, and initial marketing campaigns.",
  },
  {
    icon: TrendingUp,
    title: "4. Scale & Optimize",
    description: "We provide continuous, 24/7 management and use real-time data to optimize performance, drive profitability, and fuel your global expansion.",
  },
];

export default function OurProcess() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--groe-navy)] mb-6">
            Our Proven Process for Growth
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            A clear, four-step journey from strategic planning to unstoppable global scale.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line - a bit tricky to make responsive, so using a simple visual guide for now */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 -translate-y-1/2">
             <div className="h-full w-full border-t-2 border-dashed border-gray-200"></div>
          </div>
          
          <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center bg-[var(--groe-light)] p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-[var(--groe-yellow)]/10 rounded-full flex items-center justify-center mb-6 ring-8 ring-white">
                  <step.icon className="w-10 h-10 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--groe-navy)] mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed flex-grow">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}