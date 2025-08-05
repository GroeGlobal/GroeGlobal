
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Zap,
  Brain,
  MessageSquare,
  BarChart3,
  Users,
  Globe,
  Shield,
  Smartphone,
  Monitor,
  ArrowRight,
  Calendar,
  CheckCircle,
  Play,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Technology() {
  const [selectedTool, setSelectedTool] = useState(null);
  const [activeDemo, setActiveDemo] = useState('marketing');

  useEffect(() => {
    document.title = "AI-Powered Franchise Technology Platform | Groe Technologies";

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.content = "Discover Groe Technologies' AI-powered franchise platform. Advanced marketing automation, compliance monitoring, analytics tools, and voice assistants for franchise operations.";

    // Add keywords meta
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.name = 'keywords';
      document.getElementsByTagName('head')[0].appendChild(keywordsMeta);
    }
    keywordsMeta.content = "AI franchise technology, franchise automation, AI marketing tools, franchise compliance software, franchise analytics, AI voice assistants, franchise management platform";

    // Add TechArticle schema for the technology content
    const techSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "AI-Powered Franchise Technology Platform",
      "description": "Comprehensive guide to AI-powered franchise management technologies and automation tools",
      "author": {
        "@type": "Organization",
        "name": "Groe Global"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Groe Global"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Artificial Intelligence in Franchising"
        },
        {
          "@type": "Thing",
          "name": "Franchise Management Technology"
        },
        {
          "@type": "Thing",
          "name": "Business Process Automation"
        }
      ]
    };

    // Add SoftwareApplication schema for the platform
    const softwareSchema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Groe Technologies Franchise Platform",
      "description": "AI-powered franchise management platform with marketing automation, compliance monitoring, and analytics",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web-based",
      "offers": {
        "@type": "Offer",
        "description": "Enterprise franchise management solution"
      },
      "featureList": [
        "Marketing Automation",
        "Compliance Monitoring",
        "Performance Analytics",
        "AI Voice Assistants",
        "Mobile Management"
      ]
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
          "name": "Technology",
          "item": "https://groeglobal.com/technology"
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

    insertSchema(techSchema, 'tech-schema');
    insertSchema(softwareSchema, 'software-schema');
    insertSchema(breadcrumbSchema, 'technology-breadcrumb-schema');

    return () => {
      ['tech-schema', 'software-schema', 'technology-breadcrumb-schema'].forEach(id => {
        const script = document.getElementById(id);
        if (script) script.remove();
      });
    };
  }, []);

  const aiTools = [
    {
      id: 'marketing',
      icon: BarChart3,
      title: 'Marketing Automation Platform',
      subtitle: 'AI-Powered Lead Generation & Conversion',
      description: 'Intelligent marketing automation that adapts to local markets and customer behavior',
      features: [
        'Automated lead scoring and qualification',
        'Dynamic content personalization',
        'Multi-channel campaign optimization',
        'Predictive customer lifetime value',
        'Real-time ROI tracking and adjustment',
        'Local market adaptation algorithms'
      ],
      benefits: [
        '50% increase in lead conversion rates',
        '35% reduction in customer acquisition costs',
        '60% time savings on campaign management',
        'Automated A/B testing and optimization'
      ],
      metrics: {
        conversion: '+50%',
        efficiency: '+60%',
        cost: '-35%',
        roi: '300%'
      }
    },
    {
      id: 'onboarding',
      icon: Users,
      title: 'Franchisee Onboarding System',
      subtitle: 'Intelligent Training & Development',
      description: 'AI-driven onboarding that personalizes training based on franchisee background and learning style',
      features: [
        'Personalized learning paths',
        'Interactive training modules',
        'Real-time progress tracking',
        'Competency-based assessments',
        'Automated compliance verification',
        'Ongoing performance support'
      ],
      benefits: [
        '40% faster onboarding completion',
        '90% higher retention rates',
        '75% improvement in performance scores',
        'Standardized excellence across locations'
      ],
      metrics: {
        speed: '+40%',
        retention: '90%',
        performance: '+75%',
        satisfaction: '95%'
      }
    },
    {
      id: 'compliance',
      icon: Shield,
      title: 'Compliance Monitoring Tools',
      subtitle: 'Automated Risk Management',
      description: 'Real-time compliance monitoring with predictive risk assessment and automated corrective actions',
      features: [
        'Continuous compliance scanning',
        'Predictive risk assessment',
        'Automated alert systems',
        'Digital audit trails',
        'Regulatory update notifications',
        'Corrective action workflows'
      ],
      benefits: [
        '95% reduction in compliance violations',
        '80% faster issue resolution',
        '100% audit readiness',
        'Proactive risk mitigation'
      ],
      metrics: {
        violations: '-95%',
        resolution: '+80%',
        audit: '100%',
        risk: 'Minimized'
      }
    },
    {
      id: 'voice',
      icon: MessageSquare,
      title: 'AI Voice Assistants',
      subtitle: 'Intelligent Customer & Franchisee Support',
      description: '24/7 AI-powered voice assistants for customer service and franchisee support',
      features: [
        'Natural language processing',
        'Multi-language support',
        'Context-aware responses',
        'Integration with business systems',
        'Escalation to human agents',
        'Continuous learning algorithms'
      ],
      benefits: [
        '24/7 availability without human staff',
        '70% reduction in support costs',
        '90% customer satisfaction scores',
        'Instant issue resolution'
      ],
      metrics: {
        availability: '24/7',
        cost: '-70%',
        satisfaction: '90%',
        response: 'Instant'
      }
    },
    {
      id: 'analytics',
      icon: Brain,
      title: 'Performance Analytics Platform',
      subtitle: 'Predictive Business Intelligence',
      description: 'Advanced analytics platform with predictive modeling for operational optimization',
      features: [
        'Real-time performance dashboards',
        'Predictive analytics models',
        'Automated insights generation',
        'Benchmark comparisons',
        'Trend analysis and forecasting',
        'Custom reporting capabilities'
      ],
      benefits: [
        'Data-driven decision making',
        '45% improvement in operational efficiency',
        'Early identification of issues',
        'Optimized resource allocation'
      ],
      metrics: {
        efficiency: '+45%',
        accuracy: '95%',
        insights: 'Real-time',
        optimization: 'Continuous'
      }
    },
    {
      id: 'mobile',
      icon: Smartphone,
      title: 'Mobile Management Suite',
      subtitle: 'On-the-Go Franchise Management',
      description: 'Comprehensive mobile platform for franchisees and corporate teams',
      features: [
        'Mobile-first interface design',
        'Offline capability with sync',
        'Push notifications and alerts',
        'Photo and document capture',
        'GPS-based check-ins',
        'Integrated communication tools'
      ],
      benefits: [
        'Manage operations from anywhere',
        '50% increase in response times',
        'Improved field communication',
        'Enhanced accountability'
      ],
      metrics: {
        mobility: '100%',
        response: '+50%',
        engagement: '+65%',
        efficiency: '+40%'
      }
    }
  ];

  const integrationPartners = [
    'Salesforce', 'HubSpot', 'Microsoft', 'Google', 'Zoom', 'Slack', 'QuickBooks', 'Stripe'
  ];

  return (
    <div className="bg-white">
      {/* Enhanced Hero Section */}
      <section className="py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-[var(--groe-yellow)]/20 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Zap className="w-10 h-10 text-[var(--groe-yellow)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Groe Technologies<br />
              <span className="text-[var(--groe-yellow)]">AI-Powered Franchise Platform</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Next-generation <strong>AI franchise technology</strong> that powers modern franchise operations. From intelligent marketing automation
              to predictive analytics, our <Link to={createPageUrl("Services")} className="text-[var(--groe-yellow)] hover:underline">franchise technology platform</Link> gives you the competitive edge needed to dominate your market while reducing operational complexity.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced Technology Overview with internal links */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
              The Future of Franchise Management Technology is Here
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our <strong>AI-powered franchise platform</strong> automates complex processes, provides predictive insights,
              and scales operations seamlessly—all while reducing costs and eliminating the need for extensive internal tech teams. Learn more about our <Link to={createPageUrl("Services")} className="text-[var(--groe-navy)] hover:text-[var(--groe-yellow)] font-semibold hover:underline">comprehensive franchise services</Link>.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Brain,
                title: "Advanced Artificial Intelligence",
                description: "Machine learning algorithms that continuously adapt and improve your operations automatically, learning from your data to optimize performance",
                features: ["Predictive Analytics & Forecasting", "Automated Decision Making Systems", "Advanced Pattern Recognition"]
              },
              {
                icon: Globe,
                title: "Global Scale Architecture",
                description: "Cloud-native infrastructure that scales seamlessly across all markets and time zones, supporting unlimited growth",
                features: ["Multi-Language Support", "Regional Customization", "99.9% Uptime Guarantee"]
              },
              {
                icon: Shield,
                title: "Enterprise-Grade Security",
                description: "Bank-level security protocols with comprehensive compliance monitoring and data protection across all jurisdictions",
                features: ["End-to-End Encryption", "GDPR & CCPA Compliant", "SOC 2 Type II Certified"]
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100"
              >
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-4">{item.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
                <ul className="space-y-2">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Tools Showcase */}
      <section className="py-20 bg-[var(--groe-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Comprehensive AI Tools Suite
            </h2>
            <p className="text-xl text-gray-600">
              AI-powered solutions for every aspect of franchise management—from marketing automation
              to compliance monitoring, designed to work together as an integrated ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"> {/* Added grid for aiTools in showcase */}
            {aiTools.map((tool, index) => (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedTool(tool)}
                >
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center">
                        <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mr-4">
                          <tool.icon className="w-8 h-8 text-[var(--groe-yellow)]" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-1">{tool.title}</h3>
                          <p className="text-[var(--groe-yellow)] font-semibold">{tool.subtitle}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-6 h-6 text-[var(--groe-yellow)]" />
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">{tool.description}</p>

                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(tool.metrics).map(([key, value]) => (
                        <div key={key} className="text-center p-4 bg-[var(--groe-light)] rounded-xl">
                          <div className="text-2xl font-bold text-[var(--groe-navy)] mb-1">{value}</div>
                          <div className="text-sm text-gray-600 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* Tool Detail Modal */}
      <AnimatePresence>
        {selectedTool && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedTool(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mr-4">
                      <selectedTool.icon className="w-8 h-8 text-[var(--groe-yellow)]" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-[var(--groe-navy)] mb-2">{selectedTool.title}</h2>
                      <p className="text-[var(--groe-yellow)] font-semibold text-lg">{selectedTool.subtitle}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedTool(null)}
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    ×
                  </button>
                </div>

                <p className="text-gray-700 text-lg mb-8 leading-relaxed">{selectedTool.description}</p>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-4">Key Features</h3>
                    <ul className="space-y-3">
                      {selectedTool.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-4">Benefits</h3>
                    <ul className="space-y-3">
                      {selectedTool.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-[var(--groe-yellow)] rounded-full mt-3 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="grid grid-cols-4 gap-6 mb-8">
                    {Object.entries(selectedTool.metrics).map(([key, value]) => (
                      <div key={key} className="text-center p-4 bg-[var(--groe-light)] rounded-xl">
                        <div className="text-2xl font-bold text-[var(--groe-navy)] mb-1">{value}</div>
                        <div className="text-sm text-gray-600 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <Link to={createPageUrl("Contact")}>
                      <button className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-200 inline-flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        Request a Demo
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Integration Partners */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Seamless Enterprise Integrations
            </h2>
            <p className="text-xl text-gray-600">
              Works seamlessly with the enterprise tools you already use—no disruption to existing workflows
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center opacity-60">
            {integrationPartners.map((partner, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div className="text-lg font-bold text-[var(--groe-navy)]">{partner}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Experience the Platform in Action
            </h2>
            <p className="text-xl text-gray-300">
              See firsthand how our AI platform transforms franchise operations with a personalized demo
              tailored to your specific business needs and challenges.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center mb-8">
              <div>
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Monitor className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Live Demo</h3>
                <p className="text-gray-300">Interactive walkthrough of our platform</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Expert Guidance</h3>
                <p className="text-gray-300">Our AI specialists will guide you through</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Custom Solutions</h3>
                <p className="text-gray-300">Tailored to your specific needs</p>
              </div>
            </div>

            <div className="text-center">
              <Link to={createPageUrl("Contact")}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-10 py-5 rounded-lg text-xl font-bold hover:bg-yellow-500 transition-all duration-200 shadow-2xl hover:shadow-3xl inline-flex items-center"
                >
                  <Play className="w-6 h-6 mr-3" />
                  Get a Demo
                  <ArrowRight className="w-6 h-6 ml-3" />
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
              The Future of Franchising
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're continuously innovating to stay ahead of industry trends and provide
              cutting-edge solutions for tomorrow's franchise challenges—ensuring our partners maintain their competitive advantage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Autonomous Operations",
                description: "AI systems that manage routine operations with minimal human intervention",
                timeline: "Coming 2026"
              },
              {
                title: "Predictive Market Analysis",
                description: "Advanced algorithms that identify optimal expansion opportunities",
                timeline: "In Development"
              },
              {
                title: "Blockchain Integration",
                description: "Secure, transparent franchise agreements and payments",
                timeline: "Research Phase"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-gradient-to-br from-[var(--groe-light)] to-white p-8 rounded-3xl border border-gray-100"
              >
                <div className="text-[var(--groe-yellow)] font-semibold text-sm mb-2">{item.timeline}</div>
                <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
