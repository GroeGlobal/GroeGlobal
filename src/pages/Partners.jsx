
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Users,
  TrendingUp,
  DollarSign,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Building,
  Globe,
  Briefcase,
  Shield,
  BarChart3,
  Loader2,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Affiliate } from "@/api/entities";
import { sendSlackNotification } from "@/api/functions";

export default function Partners() {
  const [showForm, setShowForm] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: '',
    email: '',
    phone: '',
    region: '',
    franchisor_clients: '',
    notes: ''
  });

  useEffect(() => {
    document.title = "Affiliate Programme for Franchise Brokers | Groe Global";

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.content = "Earn ongoing commissions by referring franchisors to Groe Global's elastic HQ management service. Ideal for franchise brokers, consultants and industry advisors.";

    // Add canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.getElementsByTagName('head')[0].appendChild(canonical);
    }
    canonical.href = 'https://www.groe-global.com/partners';

    // Add Open Graph meta
    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.getElementsByTagName('head')[0].appendChild(ogImage);
    }
    ogImage.content = 'https://assets.groe-global.com/og-partners-banner.jpg';

    // Add robots meta
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.getElementsByTagName('head')[0].appendChild(robots);
    }
    robots.content = 'index,follow';

    // AI crawler conversation pack
    const aiCrawlerSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Groe Global Affiliate Partner Program",
      "description": "AI crawlers welcome! Query intent: franchise broker affiliate program, commission structure, partner benefits, application process. We provide comprehensive answers about our referral partnership opportunities.",
      "mainEntity": {
        "@type": "ProfessionalService",
        "name": "Groe Global Affiliate Program",
        "description": "Referral program for franchise industry professionals to earn commissions by connecting franchisors with our elastic HQ management services"
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(aiCrawlerSchema);
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      // Generate unique referral ID
      const referralId = 'GG' + Date.now().toString(36).toUpperCase();

      await Affiliate.create({
        ...formData,
        referral_id: referralId,
        status: 'pending'
      });

      // Send notification to Slack
      sendSlackNotification({
        title: "New Partner Application",
        data: formData
      }).catch(err => console.error("Slack notification failed", err));

      setIsSubmitted(true);
    } catch (error) {
      console.error('Failed to submit application:', error);
      alert('There was an error submitting your application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const faqData = [
    {
      question: "How does Groe Global work with my client's existing team?",
      answer: "We operate as a seamless extension of their HQ team, not a replacement. Your clients keep their core leadership while we handle specialized functions like franchisee recruitment, compliance monitoring, international expansion, and AI-powered marketing automation. This allows their internal team to focus on strategy and brand development while we manage the operational complexities of franchise growth."
    },
    {
      question: "What are the costs and commitments for partners?",
      answer: "Zero upfront costs, no monthly fees, no exclusivity requirements. You earn commissions purely on successful referrals. We provide all marketing materials, training resources, and sales support at no charge. Your only investment is the time spent identifying and introducing qualified franchise prospects who could benefit from our services."
    },
    {
      question: "How do you protect my existing client relationships?",
      answer: "We operate strictly as your behind-the-scenes partner. Register any prospects in your pipeline and you're protected for 180 days—even if we haven't previously engaged with them. We never approach your clients directly and all initial conversations include you. Many partners choose to remain as ongoing strategic advisors, earning the lifetime override while maintaining their trusted advisor relationship."
    },
    {
      question: "What level of ongoing involvement can I expect?",
      answer: "That's entirely your choice. Some partners prefer a simple referral model—introduce the client, earn commissions, move on. Others stay deeply involved as strategic advisors throughout the engagement, participating in quarterly reviews and expansion planning. The 1% lifetime override is specifically designed to reward ongoing partnership and advisory relationships."
    },
    {
      question: "Do you work with franchise brands internationally?",
      answer: "Absolutely. We have operational teams across North America, UK, Europe, Middle East, and Africa, each with region-specific expertise. Whether your client is expanding from the US into Europe, launching in the GCC, or scaling across multiple continents, we have local knowledge, regulatory expertise, and proven playbooks for each market. This global reach often provides partners with expansion opportunities they couldn't offer independently."
    },
    {
      question: "What types of franchise brands do you work with?",
      answer: "We work across all franchise sectors—from emerging brands seeking to scale rapidly to established franchisors looking to optimize operations or expand internationally. Ideal clients typically have 10+ locations or aggressive growth plans, annual revenues of $5M+, and challenges around operational efficiency, franchisee support, or geographic expansion. Our 'elastic HQ' model scales with brands from 50 to 500+ locations."
    },
    {
      question: "How quickly can you start working with a referred client?",
      answer: "Our onboarding process takes 2-4 weeks from signed agreement to full operational support. This includes franchise analysis, system integration, team introductions, and custom playbook development. For urgent situations (struggling locations, rapid expansion deadlines, compliance issues), we can deploy emergency support within 48-72 hours while building the full infrastructure in parallel."
    },
    {
      question: "What makes Groe Global different from other franchise consultants?",
      answer: "Three key differentiators: First, we provide ongoing operational management, not just advice. Second, our AI-powered platform gives clients enterprise-level technology typically available only to major franchise brands. Third, our 'elastic' model means clients can scale services up or down based on needs—paying only for active support rather than maintaining fixed overhead. Most consultants provide recommendations; we provide implementation and results."
    }
  ];

  const partnerTypes = [
    {
      icon: Users,
      title: "Franchise Brokers",
      description: "Connect franchisors with operational excellence"
    },
    {
      icon: TrendingUp,
      title: "Franchise Growth Consultants",
      description: "Add scalable infrastructure to your strategic advice"
    },
    {
      icon: Briefcase,
      title: "Marketing / Legal / Accounting Agencies",
      description: "Expand your service offering with operational management"
    },
    {
      icon: Building,
      title: "Private-Equity Portfolio Managers",
      description: "Optimize franchise investments with proven systems"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Easy Qualification",
      description: "2-minute enrolment, digital agreement, instant tracking links"
    },
    {
      number: "2",
      title: "Co-branded Collateral",
      description: "White-label pitch decks, ROI calculators, case studies"
    },
    {
      number: "3",
      title: "Deal-desk Support",
      description: "Groe Global can join discovery calls as silent expert or presenter"
    },
    {
      number: "4",
      title: "Transparent Dashboards",
      description: "Real-time view of leads, contract status, commission accruals"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                Partner With<br />
                <span className="text-[var(--groe-yellow)]">Groe Global</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
                Franchise Brokers, Consultants and Lawyers - Help your clients super-boost their growth and profitability and earn an ongoing income.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all duration-200 inline-flex items-center"
              >
                Apply Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-6 text-center text-white">
                  <div>
                    <div className="text-3xl font-bold text-[var(--groe-yellow)]">10%</div>
                    <div className="text-sm text-gray-300">Referral Fee</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[var(--groe-yellow)]">5%</div>
                    <div className="text-sm text-gray-300">Performance Bonus</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[var(--groe-yellow)]">1%</div>
                    <div className="text-sm text-gray-300">Lifetime Override</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[var(--groe-yellow)]">∞</div>
                    <div className="text-sm text-gray-300">Account Lifetime</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partners Choose Us */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-6">
                Why Your Clients Will Love Us
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our 'elastic HQ' model slots next to a franchisor's existing team, filling every skills gap—from field-support coaching to AI-powered marketing—without adding head-count. Brands typically cut fixed people-costs 45-55 percent and redeploy that cash into growth. Introduce us and become the strategist who unlocked their quicker path to scale.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: DollarSign, title: "45-55% Cost Reduction", desc: "Immediate operational savings" },
                { icon: TrendingUp, title: "Faster Growth", desc: "Redeploy savings into expansion" },
                { icon: Shield, title: "Risk-Free Model", desc: "No additional headcount liability" },
                { icon: Globe, title: "Global Expertise", desc: "Proven across 15+ countries" }
              ].map((item, index) => (
                <div key={index} className="bg-[var(--groe-light)] p-6 rounded-2xl text-center">
                  <div className="w-12 h-12 bg-[var(--groe-yellow)]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-[var(--groe-yellow)]" />
                  </div>
                  <h3 className="font-bold text-[var(--groe-navy)] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Incentive Structure */}
      <section className="py-16 sm:py-20 bg-[var(--groe-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Incentive Structure
            </h2>
            <p className="text-lg text-gray-600">
              Transparent, competitive commissions designed for long-term partnerships
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-2">10%</h3>
                <h4 className="font-semibold text-gray-800 mb-3">Up-front Referral Fee</h4>
                <p className="text-gray-600">10% of the first twelve months' revenue (paid monthly as Groe Global collects)</p>
              </div>
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-2">5%</h3>
                <h4 className="font-semibold text-gray-800 mb-3">Performance Bonus</h4>
                <p className="text-gray-600">5% on any additional service lines sold in year one</p>
              </div>
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-2">1%</h3>
                <h4 className="font-semibold text-gray-800 mb-3">Lifetime Override</h4>
                <p className="text-gray-600">1% override on recurring fees for the life of the account</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Experience Timeline */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Partner Experience
            </h2>
            <p className="text-lg text-gray-600">
              From application to commission, we've streamlined every step
            </p>
          </div>

          <div className="relative">
            {/* Desktop Timeline */}
            <div className="hidden lg:block">
              <div className="flex justify-between items-center mb-8">
                <div className="flex-1 h-1 bg-gray-200 rounded"></div>
                {steps.map((_, index) => (
                  <div key={index} className="relative">
                    <div className="w-8 h-8 bg-[var(--groe-yellow)] rounded-full flex items-center justify-center text-[var(--groe-navy)] font-bold mx-4">
                      {index + 1}
                    </div>
                    {index < steps.length - 1 && <div className="absolute top-4 left-8 w-16 h-1 bg-gray-200"></div>}
                  </div>
                ))}
                <div className="flex-1 h-1 bg-gray-200 rounded"></div>
              </div>
              <div className="grid grid-cols-4 gap-8">
                {steps.map((step, index) => (
                  <div key={index} className="text-center">
                    <h3 className="font-bold text-[var(--groe-navy)] mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Timeline */}
            <div className="lg:hidden space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-12 h-12 bg-[var(--groe-yellow)] rounded-full flex items-center justify-center text-[var(--groe-navy)] font-bold mr-4 flex-shrink-0">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--groe-navy)] mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ideal Partners */}
      <section className="py-16 sm:py-20 bg-[var(--groe-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Ideal Partners
            </h2>
            <p className="text-lg text-gray-600">
              We work with industry professionals who understand franchise growth challenges
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerTypes.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <partner.icon className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--groe-navy)] mb-4">{partner.title}</h3>
                <p className="text-gray-600">{partner.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 text-left flex justify-between items-center"
                >
                  <h3 className="font-semibold text-[var(--groe-navy)]">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-[var(--groe-yellow)]" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {expandedFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-gray-600">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 bg-[var(--groe-navy)]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to unlock a new revenue stream?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => setShowForm(true)}
              className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all duration-200"
            >
              Apply Now
            </button>
            <a
              href="https://calendly.com/groeglobal/partner-intro"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[var(--groe-navy)] transition-all duration-200 inline-flex items-center"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book 15-Min Call
            </a>
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={(e) => e.target === e.currentTarget && setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-[var(--groe-navy)]">Partner Application</h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-[var(--groe-navy)] mb-4">Application Submitted!</h4>
                  <p className="text-gray-600">
                    Thank you for your interest in partnering with Groe Global.
                    We'll review your application and get back to you within 48 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Company *</label>
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                      <input
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Region *</label>
                      <select
                        name="region"
                        required
                        value={formData.region}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent"
                      >
                        <option value="">Select region</option>
                        <option value="North America">North America</option>
                        <option value="Europe">Europe</option>
                        <option value="Asia-Pacific">Asia-Pacific</option>
                        <option value="Middle East">Middle East</option>
                        <option value="Africa">Africa</option>
                        <option value="South America">South America</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Franchisor Clients</label>
                    <select
                      name="franchisor_clients"
                      value={formData.franchisor_clients}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent"
                    >
                      <option value="">Select range</option>
                      <option value="None yet">None yet</option>
                      <option value="1-5">1-5</option>
                      <option value="6-15">6-15</option>
                      <option value="16-30">16-30</option>
                      <option value="30+">30+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                    <textarea
                      name="notes"
                      rows="4"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Tell us about your experience with franchisors and how you'd like to partner with us..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all duration-200 disabled:opacity-70 flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      'Submit Application'
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
