
import React, { useState, useEffect } from "react";
import { Phone, Calendar, ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { SendEmail } from "@/api/integrations";
import { Link } from "react-router-dom"; // Assuming react-router-dom for Link component
import { sendSlackNotification } from "@/api/functions"; // Added import

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    phone: '',
    message: '',
    franchiseCount: '',
    timeline: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Simple utility for creating page URLs, as implied by the JSX modification outline.
  // In a full application, this might be part of a larger routing setup or a global utility.
  const createPageUrl = (pageName) => {
    switch (pageName) {
      case "WhyGroe":
        return "/why-groe"; // Example path for "WhyGroe" page
      default:
        return `/${pageName.toLowerCase().replace(/\s/g, '-')}`;
    }
  };

  useEffect(() => {
    document.title = "Contact Groe Global | Book Free Franchise Strategy Call";
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.content = "Contact Groe Global for a free franchise strategy consultation. Expert franchise management analysis, cost savings assessment, and custom growth roadmap. Book your call today.";

    // Add keywords meta
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.name = 'keywords';
      document.getElementsByTagName('head')[0].appendChild(keywordsMeta);
    }
    keywordsMeta.content = "contact groe global, franchise strategy call, franchise consultation, franchise management contact, free franchise assessment, franchise expert consultation";

    // Enhanced ContactPage schema
    const contactSchema = {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Groe Global - Free Franchise Strategy Consultation",
      "description": "Get in touch to book your complimentary franchise strategy consultation and custom growth analysis",
      "mainEntity": {
        "@type": "Organization",
        "name": "Groe Global",
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+1-805-705-8020",
            "contactType": "sales",
            "availableLanguage": "English",
            "hoursAvailable": "Mo-Fr 09:00-17:00"
          }
        ]
      }
    };

    // Enhanced Service schema for consultation
    const consultationSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Free Franchise Strategy Consultation",
      "description": "Complimentary 30-minute franchise strategy consultation with custom franchise growth analysis and cost savings assessment",
      "provider": {
        "@type": "Organization",
        "name": "Groe Global"
      },
      "serviceType": "Business Consulting",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "description": "Complimentary franchise strategy session",
        "eligibility": {
          "@type": "BusinessEntityType",
          "name": "Franchise Businesses"
        }
      },
      "areaServed": {
        "@type": "Place",
        "name": "Global"
      }
    };

    // Add breadcrumb schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://groeglobal.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Contact",
          "item": "https://groeglobal.com/contact"
        }
      ]
    };

    // Insert schemas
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

    insertSchema(contactSchema, 'contact-schema');
    insertSchema(consultationSchema, 'consultation-schema');
    insertSchema(breadcrumbSchema, 'contact-breadcrumb-schema');

    return () => {
      ['contact-schema', 'consultation-schema', 'contact-breadcrumb-schema'].forEach(id => {
        const script = document.getElementById(id);
        if (script) script.remove();
      });
      // Clean up keywords meta tag if it was dynamically added
      const keywordsMetaEl = document.querySelector('meta[name="keywords"]');
      if (keywordsMetaEl) keywordsMetaEl.remove();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    
    const subject = `New Strategy Call Request from ${formData.company}`;
    const body = `
      New strategy call request received from the Groe Global website.

      Name: ${formData.name}
      Email: ${formData.email}
      Company: ${formData.company}
      Role: ${formData.role || 'Not provided'}
      Phone: ${formData.phone || 'Not provided'}
      Current Franchise Count: ${formData.franchiseCount || 'Not specified'}
      Expansion Timeline: ${formData.timeline || 'Not specified'}

      Goals & Challenges:
      ${formData.message}
    `;

    const emailRecipients = ["sean@groeglobal.com", "aamena@groeglobal.com"];

    try {
      await Promise.all(
        emailRecipients.map(recipient => 
          SendEmail({
            to: recipient,
            subject: subject,
            body: body,
            from_name: "Groe Global Website"
          })
        )
      );

      // Send notification to Slack
      sendSlackNotification({
        title: "New Strategy Call Request",
        data: formData
      }).catch(err => console.error("Slack notification failed", err));
      
      setIsSubmitted(true);
    } catch (error) {
      console.error("Failed to send email:", error);
      alert("There was an error submitting your request. Please try again later.");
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

  return (
    <div className="bg-white">
      {/* Enhanced Hero Section */}
      <section className="py-16 sm:py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Let's Build Your<br />
              <span className="text-[var(--groe-yellow)]">Franchise Empire</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Schedule a <strong>free franchise strategy call</strong> with our franchise experts. We'll analyze your current operations 
              and show you exactly how to scale without the overhead. Get your custom <Link to={createPageUrl("WhyGroe")} className="text-[var(--groe-yellow)] hover:underline">franchise cost savings analysis</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-20 bg-[var(--groe-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              
              {/* Form Section */}
              <div className="p-8 sm:p-12 order-2 lg:order-1">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center flex flex-col justify-center items-center h-full"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[var(--groe-navy)] mb-4">Thank You!</h3>
                    <p className="text-gray-600 max-w-sm">
                      Your information has been received. Our team will contact you within 24 hours 
                      to schedule your strategy call.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="text-2xl sm:text-3xl font-bold text-[var(--groe-navy)] mb-4">
                        Schedule Your Strategy Call
                      </h2>
                      <p className="text-gray-600">
                        Fill out this form to get started. It only takes a minute.
                      </p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                          <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Company *</label>
                          <input type="text" name="company" required value={formData.company} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent" />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                          <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Your Role</label>
                          <input type="text" name="role" value={formData.role} onChange={handleChange} placeholder="e.g., CEO, VP Operations" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent" />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-2">Current Franchise Count</label>
                              <select name="franchiseCount" value={formData.franchiseCount} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent">
                                <option value="">Select range</option>
                                <option value="0">Planning to franchise</option>
                                <option value="1-10">1-10 locations</option>
                                <option value="11-50">11-50 locations</option>
                                <option value="51-100">51-100 locations</option>
                                <option value="100+">100+ locations</option>
                              </select>
                          </div>
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent" />
                          </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-2">Expansion Timeline</label>
                              <select name="timeline" value={formData.timeline} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent">
                                <option value="">Select timeline</option>
                                <option value="immediate">Immediate (0-3 months)</option>
                                <option value="short-term">Short-term (3-6 months)</option>
                                <option value="medium-term">6-12 months</option>
                                <option value="long-term">12+ months</option>
                              </select>
                          </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Tell us about your goals & challenges *</label>
                        <textarea name="message" required rows="3" value={formData.message} onChange={handleChange} placeholder="e.g., Scaling support for 50+ new locations, reducing operational costs, improving franchisee performance..." className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent" />
                      </div>
                      <motion.button type="submit" disabled={isSubmitting} whileHover={{ scale: isSubmitting ? 1 : 1.02 }} whileTap={{ scale: isSubmitting ? 1 : 0.98 }} className="w-full bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all shadow-lg hover:shadow-xl flex items-center justify-center disabled:opacity-70">
                        {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Request Consultation'}
                      </motion.button>
                    </form>
                  </>
                )}
              </div>

              {/* Info Section */}
              <div className="p-8 sm:p-12 bg-[var(--groe-navy)] text-white flex flex-col justify-between order-1 lg:order-2">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-[var(--groe-yellow)]">
                    What to Expect
                  </h3>
                  <ul className="space-y-4">
                    {[
                      "30-minute strategy consultation",
                      "Custom franchise growth analysis",
                      "Cost savings breakdown",
                      "Implementation roadmap",
                      "No-obligation assessment"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-200">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-12 pt-8 border-t border-gray-700">
                    <h4 className="font-semibold mb-3">Or contact us directly:</h4>
                    <div className="flex items-center p-4 bg-white/10 rounded-lg">
                      <div className="w-10 h-10 bg-[var(--groe-yellow)]/20 rounded-lg flex items-center justify-center mr-4">
                        <Phone className="w-5 h-5 text-[var(--groe-yellow)]" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-200">Whatsapp Number</div>
                        <div className="text-gray-300">+1 (805) 705 8020</div>
                      </div>
                    </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
