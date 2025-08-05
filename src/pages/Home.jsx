
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, Users, Building, Globe, TrendingUp, Calendar, CheckCircle, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import ClientLogoGallery from '../components/home/ClientLogoGallery';
import OurProcess from '../components/home/OurProcess';
import ConnectingLinesBackground from '../components/home/ConnectingLinesBackground';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    document.title = "Groe Global | Expert Outsourced Franchise Management - Scale Without Overhead";

    // Enhanced meta description with more keywords
    let metaDescription = document.querySelector('meta[name="description"]'); // Fixed typo: Ор) -> "description"
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.content = "Groe Global: Expert franchise management services. Scale rapidly with 60% cost savings, AI-powered tools, and elastic HQ team augmentation. Franchise recruitment, operations, and global expansion expertise.";

    // Add keywords meta tag
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.name = 'keywords';
      document.getElementsByTagName('head')[0].appendChild(keywordsMeta);
    }
    keywordsMeta.content = "franchise management, franchise recruitment, franchise operations, team augmentation, franchise consulting, AI franchise tools, international franchise expansion, franchise cost reduction";

    // Enhanced Organization schema with more details
    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Groe Global",
      "alternateName": ["Groe Technologies", "Groe"],
      "description": "Leading franchise management company providing elastic HQ team augmentation, AI-powered tools, and comprehensive franchise infrastructure services for rapid scaling and cost optimization.",
      "url": "https://groeglobal.com",
      "logo": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/f0e765123_groelogoyellow-21.png",
      "foundingDate": "2019",
      "numberOfEmployees": "50+",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+1-805-705-8020",
        "contactType": "sales",
        "availableLanguage": "English",
        "hoursAvailable": "Mo-Fr 09:00-17:00"
      },
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "US"
      },
      "sameAs": [
        "https://www.linkedin.com/company/groe-global"
      ],

      "serviceArea": [
        {
          "@type": "Place",
          "name": "North America"
        },
        {
          "@type": "Place",
          "name": "Europe"
        },
        {
          "@type": "Place",
          "name": "Asia-Pacific"
        }
      ],

      "knowsAbout": [
        "Franchise Management",
        "Franchise Operations",
        "International Expansion",
        "AI-Powered Business Solutions",
        "Team Augmentation",
        "Franchise Recruitment",
        "Cost Optimization",
        "Business Scaling"
      ],

      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Franchise Infrastructure Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Franchise Operations Management",
              "description": "Complete operational oversight and franchisee support systems"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Franchise Recruitment Excellence",
              "description": "AI-powered franchisee acquisition and onboarding programs"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Global Expansion Expertise",
              "description": "International market entry and cross-border scaling solutions"
            }
          }
        ]

      }
    };

    // Enhanced WebSite schema
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Groe Global",
      "url": "https://groeglobal.com",
      "description": "Expert franchise management and team augmentation services",
      "publisher": {
        "@type": "Organization",
        "name": "Groe Global"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://groeglobal.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    };

    // Add Service schema (original, kept for consistency)
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Franchise Management Services",
      "description": "Comprehensive outsourced franchise management including operations, recruitment, training, and international expansion",
      "provider": {
        "@type": "Organization",
        "name": "Groe Global"
      },
      "serviceType": "Business Consulting",
      "category": "Franchise Management",
      "audience": {
        "@type": "Audience",
        "audienceType": "Franchise Owners"
      }
    };

    // Add BreadcrumbList schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://groeglobal.com"
        }
      ]

    };

    // Insert schemas into head
    const insertSchema = (schema, id) => {
      let existingScript = document.getElementById(id);
      if (existingScript) {
        existingScript.remove();
      }
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      script.innerHTML = JSON.stringify(schema);
      document.head.appendChild(script);
    };

    insertSchema(organizationSchema, 'organization-schema');
    insertSchema(websiteSchema, 'website-schema');
    insertSchema(serviceSchema, 'service-schema');
    insertSchema(breadcrumbSchema, 'breadcrumb-schema'); // New schema

    // Cleanup function
    return () => {
      // Remove the keywords meta tag
      const keywordsTag = document.querySelector('meta[name="keywords"]');
      if (keywordsTag) {
        keywordsTag.remove();
      }

      ['organization-schema', 'website-schema', 'service-schema', 'breadcrumb-schema'].forEach((id) => {
        const script = document.getElementById(id);
        if (script) script.remove();
      });
    };
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[var(--groe-navy)] pt-16 pb-16 sm:pt-20 sm:pb-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Large blurred shapes for atmosphere */}
          <motion.div
            className="absolute top-20 left-20 w-72 h-72 bg-[var(--groe-yellow)]/10 rounded-full blur-3xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }} />

          <motion.div
            className="absolute bottom-20 right-20 w-96 h-96 bg-[var(--groe-yellow)]/5 rounded-full blur-3xl"
            animate={{
              x: [0, -40, 0],
              y: [0, 20, 0]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }} />


          {/* New connecting lines animation */}
          <ConnectingLinesBackground />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.8 }}>

            <h1 className="text-amber-400 mb-6 font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight max-w-6xl mx-auto">
              The Perfect Extension To An Overstretched Franchise HQ Team
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              As a franchisor, hiring additional support personel can put a heavy strain on your finances. Groe Global supports your <strong>core team</strong> and instantly extends your team size and <strong>franchising expertise</strong> too.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to={createPageUrl("Contact")}>
                <motion.button whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all duration-200 shadow-2xl hover:shadow-3xl flex items-center">

                  <Calendar className="w-5 h-5 mr-2" />
                  Book a Call
                  <ArrowRight className="w-5 h-5 ml-2" />
                </motion.button>
              </Link>
              <Link to={createPageUrl("Services")}>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[var(--groe-navy)] transition-all duration-200">
                  Explore Services
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Logos Gallery */}
      <ClientLogoGallery />

      {/* Enhanced Team Impact Section with better semantic structure */}
      <section className="py-16 sm:py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Scale Your Franchise Operations?
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
              Stop struggling with hiring challenges, lengthy recruitment processes, and operational bottlenecks.
              Let us seamlessly extend your team with world-class <Link to={createPageUrl("Services")} className="text-[var(--groe-yellow)] hover:underline">franchise management experts</Link> who start delivering results from day one.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: Users,
                  title: "Expert Franchise Team Extension",
                  description: "Add seasoned franchise professionals to your operations immediately—no recruitment delays, no onboarding time, no learning curves. Get instant access to specialized expertise."
                },
                {
                  icon: TrendingUp,
                  title: "Instant Franchise Scalability",
                  description: "Double your operational capacity without hiring headaches. Scale up during growth periods, scale down when needed—complete flexibility for franchise expansion."
                },
                {
                  icon: DollarSign,
                  title: "Up to 60% Franchise Cost Savings",
                  description: "Access elite franchise talent for a fraction of internal hiring costs. No salaries, benefits, office space, or equipment expenses. Maximize franchise ROI."
                }].
                map((benefit, index) =>
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">

                    <div className="w-16 h-16 bg-[var(--groe-yellow)]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <benefit.icon className="w-8 h-8 text-[var(--groe-yellow)]" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
                  </motion.div>
                )}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to={createPageUrl("WhyGroe")}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all duration-200 shadow-2xl hover:shadow-3xl flex items-center">

                  How It Works
                  <ArrowRight className="w-5 h-5 ml-2" />
                </motion.button>
              </Link>
              <Link to={createPageUrl("Contact")}>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[var(--groe-navy)] transition-all duration-200">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Core Services Preview with internal linking */}
      <section className="py-16 sm:py-20 bg-[var(--groe-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--groe-navy)] mb-6">
              Complete Franchise Infrastructure Services
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              From initial <strong>franchise setup</strong> to <Link to={createPageUrl("Services")} className="text-[var(--groe-navy)] hover:text-[var(--groe-yellow)] font-semibold hover:underline">global expansion</Link>, we handle every operational detail
              so you can focus on what matters most—growing your brand and increasing profitability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Building,
                title: "Franchise Operations Management",
                description: "Complete operational oversight, compliance monitoring, and franchisee support systems. We become your extended operations team, handling day-to-day franchise management seamlessly.",
                linkText: "Learn more about our operations services"
              },
              {
                icon: Users,
                title: "Franchise Recruitment & Training Excellence",
                description: "AI-powered franchisee acquisition, comprehensive onboarding programs, and ongoing development systems. We find, train, and support your ideal franchise partners.",
                linkText: "Discover our recruitment process"
              },
              {
                icon: Globe,
                title: "Global Franchise Expansion Expertise",
                description: "International market entry, regulatory compliance, and cross-border scaling solutions. Expand globally with confidence using our proven international franchise frameworks.",
                linkText: "Explore international expansion"
              }].
              map((service, index) =>
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">

                  <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-[var(--groe-yellow)]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                  <Link to={createPageUrl("Services")} className="text-[var(--groe-yellow)] hover:text-[var(--groe-navy)] font-medium hover:underline inline-flex items-center">
                    {service.linkText}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </motion.div>
              )}
          </div>

          <div className="text-center mt-12">
            <Link to={createPageUrl("Services")}>
              <button className="bg-[var(--groe-navy)] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[var(--groe-yellow)] hover:text-[var(--groe-navy)] transition-all duration-200 inline-flex items-center">
                View All Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works / Our Process Section */}
      <OurProcess />

      {/* Enhanced Value Proposition with more keywords */}
      <section className="py-16 sm:py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8">
                Scale Your Franchise Without the Overhead
              </h2>
              <div className="space-y-6">
                {[
                  "Reduce franchise operational costs by up to 60% compared to internal hiring",
                  "Launch new franchise markets 3x faster with proven systems and expertise",
                  `Access enterprise-grade <a href="${createPageUrl('Technology')}" class="text-[var(--groe-yellow)] hover:underline">AI franchise tools</a> and automation platforms`,
                  "24/7 global franchise support infrastructure across 15+ countries"].
                  map((benefit, index) =>
                    <div key={index} className="flex items-center text-white">
                      <CheckCircle className="w-6 h-6 text-green-400 mr-4 flex-shrink-0" />
                      <span className="text-lg" dangerouslySetInnerHTML={{ __html: benefit }} />
                    </div>
                  )}
              </div>
              <div className="mt-8">
                <Link to={createPageUrl("ROICalculator")}>
                  <button className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all duration-200">
                    Calculate Savings
                  </button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 sm:p-8">
                <div className="grid grid-cols-2 gap-6 text-center text-white">
                  <div>
                    <div className="text-3xl font-bold text-green-400">Up to 60%</div>
                    <div className="text-sm text-gray-300">Cost Reduction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-400">3x</div>
                    <div className="text-sm text-gray-300">Faster Launch</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-400">24/7</div>
                    <div className="text-sm text-gray-300">Support</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-400">15+</div>
                    <div className="text-sm text-gray-300">Countries</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Final CTA */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--groe-navy)] mb-6">
            Ready to Transform Your Franchise Operations?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8">
            Join industry leaders who've partnered with Groe Global to build unstoppable <strong>franchise operations</strong>.
            Get your free <Link to={createPageUrl("Contact")} className="text-[var(--groe-navy)] hover:text-[var(--groe-yellow)] font-semibold hover:underline">franchise strategy consultation</Link> and discover how we can double your team's impact while reducing costs.
          </p>
          <Link to={createPageUrl("Contact")}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 sm:px-10 py-4 sm:py-5 rounded-lg text-lg sm:text-xl font-bold hover:bg-yellow-500 transition-all duration-200 shadow-2xl hover:shadow-3xl inline-flex items-center">

              <Calendar className="w-6 h-6 mr-3" />
              Book Your Call
              <ArrowRight className="w-6 h-6 ml-3" />
            </motion.button>
          </Link>
        </div>
      </section>
    </div>);

}
