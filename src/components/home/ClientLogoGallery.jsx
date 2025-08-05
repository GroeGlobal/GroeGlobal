import React from 'react';
import { motion } from 'framer-motion';

export default function ClientLogoGallery() {
  const clientLogos = [
    { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/46560fe07_1.png", alt: "Techy Logo" },
    { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/225ca5d28_2.png", alt: "NerdsToGo Logo" },
    { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/03651774a_3.png", alt: "HomeVestors Logo" },
    { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6ab1280d7_4.png", alt: "Shuttercraft Logo" },
    { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/556c917fd_5.png", alt: "Experimac Logo" },
    { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/f92a504df_6.png", alt: "BusinessesForSale.com Logo" },
    { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/209ea916d_7.png", alt: "FFIA Africa Logo" },
    { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/d3652228d_8.png", alt: "SPARKS Logo" }
  ];

  // Duplicate the logos to create seamless loop
  const duplicatedLogos = [...clientLogos, ...clientLogos];

  return (
    <section className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--groe-navy)] mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-gray-600 text-lg">
            Powering franchise growth across multiple industries
          </p>
        </div>
        
        {/* Marquee Container */}
        <div className="relative">
          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
          
          {/* Scrolling logos */}
          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-16 sm:gap-20 lg:gap-24 items-center"
              animate={{
                x: ["0%", "-50%"]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear"
                }
              }}
            >
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center justify-center"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-28 sm:h-32 lg:h-36 w-auto max-w-none object-contain hover:grayscale transition-all duration-300 cursor-pointer"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        
        {/* Additional info */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            Join 200+ successful franchise locations across 15+ countries
          </p>
        </div>
      </div>
    </section>
  );
}