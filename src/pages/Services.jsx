
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Building, 
  Users, 
  Globe, 
  Zap, 
  DollarSign, 
  FileText, 
  ChevronRight,
  ArrowRight,
  CheckCircle,
  Calendar,
  GraduationCap,
  BarChart3,
  Settings,
  Shield,
  TrendingUp,
  Briefcase
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Services() {
  const [expandedService, setExpandedService] = useState(null);

  useEffect(() => {
    document.title = "Franchise Management Services | Comprehensive Solutions - Groe Global";
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.content = "Complete franchise management services: recruitment, operations, training, marketing, international expansion, legal compliance, AI tools. Expert franchise consulting and support.";

    // Add keywords meta
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.name = 'keywords';
      document.getElementsByTagName('head')[0].appendChild(keywordsMeta);
    }
    keywordsMeta.content = "franchise management services, franchise recruitment, franchise operations, franchise training, franchise marketing, international franchise expansion, franchise legal compliance, AI franchise tools";

    // Enhanced Service schema for comprehensive franchise services
    const servicesSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Groe Global Franchise Management Services",
      "description": "Comprehensive franchise infrastructure and management services",
      "itemListElement": [
        {
          "@type": "Service",
          "position": 1,
          "name": "Franchisee Recruitment & Onboarding",
          "description": "AI-powered candidate matching, discovery facilitation, and comprehensive onboarding programs for franchise success",
          "provider": {
            "@type": "Organization",
            "name": "Groe Global"
          },
          "serviceType": "Franchise Recruitment",
          "areaServed": {
            "@type": "Place",
            "name": "Global"
          }
        },
        {
          "@type": "Service", 
          "position": 2,
          "name": "Franchisee Support & Field Operations",
          "description": "24/7 support infrastructure, KPI monitoring, and regional coaching for optimal franchise performance",
          "provider": {
            "@type": "Organization", 
            "name": "Groe Global"
          },
          "serviceType": "Franchise Operations",
          "areaServed": {
            "@type": "Place",
            "name": "Global"
          }
        },
        {
          "@type": "Service",
          "position": 3, 
          "name": "International Franchise Expansion",
          "description": "Global market entry, regulatory compliance, and cross-border scaling for franchise brands",
          "provider": {
            "@type": "Organization",
            "name": "Groe Global"
          },
          "serviceType": "International Business Development",
          "areaServed": {
            "@type": "Place",
            "name": "Global"
          }
        },
        {
          "@type": "Service",
          "position": 4, 
          "name": "AI-Enhanced Franchise Infrastructure", 
          "description": "Cutting-edge AI tools, automation systems, and intelligent dashboards for franchise optimization",
          "provider": {
            "@type": "Organization",
            "name": "Groe Global"
          },
          "serviceType": "Technology Solutions",
          "areaServed": {
            "@type": "Place", 
            "name": "Global"
          }
        }
      ]
    };

    // Add FAQ schema for common service questions
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What franchise services does Groe Global offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Groe Global offers comprehensive franchise services including franchisee recruitment and onboarding, support and field operations, training and development, marketing automation, international expansion, legal compliance, financial management, store development, AI-powered tools, and crisis management."
          }
        },
        {
          "@type": "Question",
          "name": "How much can I save with Groe Global's services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our clients typically save up to 60% compared to building equivalent in-house teams, while gaining access to enterprise-level expertise and AI-powered tools."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide international expansion support?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we provide complete international expansion services including country feasibility studies, master franchise structuring, localization of materials, partner identification, and launch support across 15+ countries."
          }
        }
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
          "name": "Services",
          "item": "https://groeglobal.com/services"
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

    insertSchema(servicesSchema, 'services-schema');
    insertSchema(faqSchema, 'services-faq-schema');
    insertSchema(breadcrumbSchema, 'services-breadcrumb-schema');

    return () => {
      ['services-schema', 'services-faq-schema', 'services-breadcrumb-schema'].forEach(id => {
        const script = document.getElementById(id);
        if (script) script.remove();
      });
    };
  }, []);

  const services = [
    {
      id: 'recruitment',
      icon: Users,
      title: 'Franchisee Recruitment & Onboarding',
      subtitle: 'AI-powered candidate matching and seamless onboarding',
      description: 'Complete franchisee acquisition system from strategic profiling to launch milestone tracking',
      details: {
        overview: 'End-to-end franchisee recruitment using AI-powered matching technology and comprehensive onboarding programs designed for rapid, successful launches.',
        features: [
          'Strategic Franchisee Profiling & Persona Development',
          'AI-powered Candidate Matching (FranchiseBroker.ai)',
          'Discovery Day Planning & Facilitation',
          'Onboarding Process Design & Execution',
          'New Franchisee Launch Roadmaps & Milestone Tracking'
        ],
        benefits: [
          '40% higher franchisee retention rates',
          '60% faster candidate qualification process',
          'Improved long-term performance outcomes',
          'Reduced recruitment costs and time-to-market'
        ],
        deliverables: [
          'Candidate pipeline dashboard',
          'AI-powered screening and evaluation tools',
          'Comprehensive onboarding curriculum',
          'Launch milestone tracking system'
        ]
      }
    },
    {
      id: 'support',
      icon: Building,
      title: 'Franchisee Support & Field Operations',
      subtitle: 'Comprehensive operational oversight and performance optimization',
      description: '24/7 support infrastructure with AI-assisted helpdesk and regional coaching programs',
      details: {
        overview: 'Complete franchisee support ecosystem combining live support, AI assistance, and performance optimization to ensure operational excellence across your network.',
        features: [
          'Franchisee Helpdesk (Live or AI-assisted)',
          'Scheduled Support Calls & Visit Programmes',
          'Unit-Level KPI Tracking & Health Monitoring',
          'Franchisee Troubleshooting & Turnaround Plans',
          'Regional Coaching & Performance Optimization',
          'Store Management on Behalf of Franchisors (Babysitting Model)'
        ],
        benefits: [
          '95% franchisee satisfaction rates',
          '24/7 support availability',
          'Proactive issue identification and resolution',
          'Improved unit-level performance metrics'
        ],
        deliverables: [
          'Multi-channel support helpdesk',
          'Performance monitoring dashboard',
          'Turnaround and optimization playbooks',
          'Regional coaching programs'
        ]
      }
    },
    {
      id: 'training',
      icon: GraduationCap,
      title: 'Training & Development',
      subtitle: 'Comprehensive learning systems and operations manual development',
      description: 'End-to-end training program design with virtual learning environments and AI-coaching systems',
      details: {
        overview: 'Complete training infrastructure including operations manual development, virtual learning platforms, and AI-enhanced coaching systems for consistent excellence.',
        features: [
          'End-to-End Franchisee Training Programme Design',
          'Operations Manual Development & Rewrites',
          'Virtual Learning Environments & LMS Integration',
          'In-Person Training Facilitation (Initial & Ongoing)',
          'AI-Coaching Bots & Smart FAQ Systems'
        ],
        benefits: [
          'Standardized training delivery across all locations',
          '50% reduction in training time and costs',
          'Interactive, engaging learning experiences',
          'Continuous learning and development support'
        ],
        deliverables: [
          'Complete training curriculum and materials',
          'Updated operations manuals and SOPs',
          'Virtual learning management system',
          'AI-powered coaching and support tools'
        ]
      }
    },
    {
      id: 'marketing',
      icon: BarChart3,
      title: 'Franchise Marketing & Brand Growth',
      subtitle: 'AI-enhanced marketing toolkits and brand consistency programs',
      description: 'Centralized marketing automation with local customization and brand consistency audits',
      details: {
        overview: 'Comprehensive marketing support combining centralized AI tools with local market customization to drive consistent brand growth and customer acquisition.',
        features: [
          'Franchisee Local Marketing Playbooks',
          'Centralized AI Marketing Toolkits',
          'Campaign-in-a-Box: Monthly Promo Packs',
          'Social Media Management (Local & Brand-wide)',
          'AI Search (GEO) Optimization for National & Local Visibility',
          'Brand Consistency Audits & Refreshes'
        ],
        benefits: [
          '50% increase in local marketing effectiveness',
          'Consistent brand presentation across all locations',
          'Automated campaign deployment and optimization',
          'Enhanced local and national search visibility'
        ],
        deliverables: [
          'Marketing automation platform',
          'Local marketing playbooks and templates',
          'Monthly promotional campaign packages',
          'Brand consistency monitoring system'
        ]
      }
    },
    {
      id: 'sales-expansion',
      icon: TrendingUp,
      title: 'Franchise Sales & Network Expansion',
      subtitle: 'Complete sales funnel automation and expansion strategy',
      description: 'Franchise opportunity positioning, sales automation, and broker engagement management',
      details: {
        overview: 'End-to-end franchise sales infrastructure including positioning, funnel automation, and broker networks to accelerate sustainable network growth.',
        features: [
          'Franchise Opportunity Positioning & Pitch Decks',
          'Franchise Sales Funnel Design & Automation',
          'Lead Nurturing Email & SMS Workflows',
          'Discovery Call Training & Scripts',
          'Broker Engagement Strategy & Management'
        ],
        benefits: [
          'Increased franchise sales conversion rates',
          'Automated lead nurturing and qualification',
          'Professional positioning and presentation materials',
          'Expanded reach through broker networks'
        ],
        deliverables: [
          'Sales funnel automation system',
          'Professional pitch decks and positioning materials',
          'Lead nurturing workflow templates',
          'Broker engagement and management platform'
        ]
      }
    },
    {
      id: 'international',
      icon: Globe,
      title: 'International Expansion Support',
      subtitle: 'Global market entry and localization expertise',
      description: 'Country feasibility studies, master franchise structuring, and international launch support',
      details: {
        overview: 'Complete international expansion services including market analysis, legal localization, partner identification, and launch support for successful global growth.',
        features: [
          'Country Feasibility Studies',
          'Master Franchise Model Structuring',
          'Localisation of Legal & Marketing Materials',
          'In-Market Partner Identification & Vetting',
          'Launch Support in Foreign Territories'
        ],
        benefits: [
          'Reduced international expansion risks',
          '75% faster market entry timelines',
          'Local expertise and regulatory compliance',
          'Established partner networks in target markets'
        ],
        deliverables: [
          'Market feasibility and opportunity reports',
          'Master franchise legal structures',
          'Localized marketing and legal materials',
          'Partner identification and vetting process'
        ]
      }
    },
    {
      id: 'legal-compliance',
      icon: Shield,
      title: 'Legal & Compliance Advisory',
      subtitle: 'Comprehensive legal support and regulatory compliance',
      description: 'Franchise agreements, FDD management, and ongoing compliance monitoring frameworks',
      details: {
        overview: 'Complete legal and compliance infrastructure ensuring regulatory adherence across all jurisdictions with proactive risk management and IP protection.',
        features: [
          'Franchise Agreement Drafting & Amendments',
          'Franchise Disclosure Document (FDD) Reviews',
          'Ongoing Compliance Monitoring Frameworks',
          'Regulatory Risk Alerts by Jurisdiction',
          'Confidentiality & IP Protection Strategy'
        ],
        benefits: [
          '100% regulatory compliance maintained',
          'Proactive risk identification and mitigation',
          'Professional legal documentation',
          'Intellectual property protection'
        ],
        deliverables: [
          'Updated franchise agreements and FDDs',
          'Compliance monitoring dashboard',
          'Regulatory risk alert system',
          'IP protection and confidentiality frameworks'
        ]
      }
    },
    {
      id: 'financial',
      icon: DollarSign,
      title: 'Financial Management & Royalty Strategy',
      subtitle: 'Financial optimization and reporting automation',
      description: 'Royalty modeling, automated reporting, and network-wide financial health monitoring',
      details: {
        overview: 'Comprehensive financial management including royalty optimization, automated reporting systems, and network-wide financial health monitoring for maximum profitability.',
        features: [
          'Royalty & Fee Structure Modelling (Flat Fee, % Revenue, Hybrid)',
          'Automated Financial Reporting Dashboards',
          'Franchisee P&L Template Development',
          'Network-wide Financial Health Audits',
          'Breakeven & Performance Benchmark Tools'
        ],
        benefits: [
          'Optimized royalty structures for maximum revenue',
          'Real-time financial visibility across network',
          'Improved franchisee financial performance',
          'Automated reporting and analysis'
        ],
        deliverables: [
          'Financial reporting and analytics platform',
          'Optimized royalty and fee structures',
          'Franchisee financial templates and tools',
          'Performance benchmarking system'
        ]
      }
    },
    {
      id: 'development',
      icon: Building,
      title: 'Store Development & Construction',
      subtitle: 'End-to-end store development and project management',
      description: 'Site selection, lease negotiation, construction management, and grand opening support',
      details: {
        overview: 'Complete store development services from site selection to grand opening, including project management, vendor coordination, and activation planning.',
        features: [
          'Site Selection Criteria & Location Vetting',
          'Lease Negotiation Support',
          'Store Fit-Out Project Management',
          'Vendor & Contractor Network Coordination',
          'Grand Opening Activation Planning'
        ],
        benefits: [
          'Faster store opening timelines',
          'Reduced construction costs through vendor networks',
          'Professional project management oversight',
          'Successful grand opening activations'
        ],
        deliverables: [
          'Site evaluation and selection criteria',
          'Project management and coordination system',
          'Vendor and contractor network access',
          'Grand opening activation playbooks'
        ]
      }
    },
    {
      id: 'technology',
      icon: Zap,
      title: 'AI-Enhanced Franchise Infrastructure',
      subtitle: 'Cutting-edge AI tools and system integration',
      description: 'AI support agents, automated knowledge bases, and conversational data dashboards',
      details: {
        overview: 'Advanced AI-powered franchise infrastructure including support agents, automated knowledge systems, and intelligent dashboards for operational excellence.',
        features: [
          'AI Support Agent Implementation (Franchisee/Customer-facing)',
          'Automated FAQ & Knowledge Base Generation',
          'AI-driven Franchisee Lead Vetting',
          'Conversational Data Dashboards for CEOs',
          'Smart Franchisee Surveying & Sentiment Tracking'
        ],
        benefits: [
          '24/7 AI-powered support availability',
          'Intelligent lead qualification and vetting',
          'Real-time sentiment and performance insights',
          'Automated knowledge management systems'
        ],
        deliverables: [
          'AI support agent implementation',
          'Automated knowledge base system',
          'Executive dashboard and analytics platform',
          'Sentiment tracking and survey tools'
        ]
      }
    },
    {
      id: 'turnaround',
      icon: Settings,
      title: 'Franchise Turnarounds & Crisis Support',
      subtitle: 'Crisis management and performance recovery programs',
      description: 'Forensic audits, turnaround task forces, and franchisee retention programs',
      details: {
        overview: 'Specialized crisis management and turnaround services including forensic analysis, rapid response teams, and comprehensive recovery programs.',
        features: [
          'Forensic Brand Audits',
          'Unit Turnaround Task Forces',
          'Franchisee Morale & Retention Programmes',
          'Communication Crisis Plans',
          'Leadership Reset & Culture Recovery Initiatives'
        ],
        benefits: [
          'Rapid crisis response and resolution',
          'Improved franchisee retention rates',
          'Restored brand reputation and performance',
          'Strengthened network culture and morale'
        ],
        deliverables: [
          'Forensic audit reports and recommendations',
          'Turnaround action plans and task forces',
          'Crisis communication frameworks',
          'Culture recovery and retention programs'
        ]
      }
    },
    {
      id: 'executive',
      icon: Briefcase,
      title: 'Executive & Exit Support',
      subtitle: 'Leadership services and EBITDA preparation',
      description: 'Fractional franchise directors, succession planning, and exit strategy preparation',
      details: {
        overview: 'Executive-level support including fractional leadership services, succession planning, and comprehensive exit preparation for maximum valuation.',
        features: [
          'Fractional Franchise Director Services',
          'Founder-to-CEO Transition Coaching',
          'Exit Strategy & Deal Structuring Advisory',
          'EBITDA Uplift Initiatives',
          'Due Diligence Readiness Support'
        ],
        benefits: [
          'Access to executive-level expertise',
          'Improved operational efficiency and profitability',
          'Optimized exit valuations and deal structures',
          'Smooth leadership transitions'
        ],
        deliverables: [
          'Fractional executive services',
          'Leadership transition and succession plans',
          'Exit strategy and preparation roadmaps',
          'EBITDA optimization programs'
        ]
      }
    }
  ];

  return (
    <div className="bg-white">
      {/* Enhanced Hero Section */}
      <section className="py-16 sm:py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Comprehensive Franchise Management<br />
              <span className="text-[var(--groe-yellow)]">Infrastructure Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Elite, high-impact <strong>franchise support structure</strong> combining deep operational expertise with cutting-edge <Link to={createPageUrl("Technology")} className="text-[var(--groe-yellow)] hover:underline">AI franchise technologies</Link>. 
              Designed to help franchisors scale rapidly, reduce internal overheads, and transform underperforming franchise units.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                <div 
                  className="p-4 sm:p-6 lg:p-8 cursor-pointer"
                  onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                >
                  <div className="flex flex-col gap-4">
                    {/* Icon and Title Row - Mobile Optimized */}
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-[var(--groe-yellow)]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[var(--groe-navy)] mb-1 sm:mb-2 leading-tight">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[var(--groe-yellow)] font-semibold mb-2 sm:mb-3 leading-snug">
                          {service.subtitle}
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedService === service.id ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1 flex-shrink-0"
                      >
                        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--groe-yellow)]" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedService === service.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-[var(--groe-light)] border-t border-gray-100"
                    >
                      <div className="p-4 sm:p-6 lg:p-8">
                        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
                          <div>
                            <h4 className="text-lg sm:text-xl font-bold text-[var(--groe-navy)] mb-3 sm:mb-4">Overview</h4>
                            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">{service.details.overview}</p>
                            
                            <h4 className="text-lg sm:text-xl font-bold text-[var(--groe-navy)] mb-3 sm:mb-4">Key Features</h4>
                            <ul className="space-y-2 mb-4 sm:mb-6">
                              {service.details.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start text-sm sm:text-base text-gray-700">
                                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                                  <span className="leading-relaxed">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-lg sm:text-xl font-bold text-[var(--groe-navy)] mb-3 sm:mb-4">Benefits</h4>
                            <ul className="space-y-2 mb-4 sm:mb-6">
                              {service.details.benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-start text-sm sm:text-base text-gray-700">
                                  <div className="w-2 h-2 bg-[var(--groe-yellow)] rounded-full mr-2 sm:mr-3 mt-2 flex-shrink-0"></div>
                                  <span className="leading-relaxed">{benefit}</span>
                                </li>
                              ))}
                            </ul>

                            <h4 className="text-lg sm:text-xl font-bold text-[var(--groe-navy)] mb-3 sm:mb-4">Deliverables</h4>
                            <ul className="space-y-2">
                              {service.details.deliverables.map((deliverable, idx) => (
                                <li key={idx} className="flex items-start text-sm sm:text-base text-gray-700">
                                  <FileText className="w-4 h-4 text-[var(--groe-yellow)] mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                                  <span className="leading-relaxed">{deliverable}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="mt-6 sm:mt-8 text-center">
                            <Link to={createPageUrl("Contact")}>
                                <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-200 inline-flex items-center text-sm sm:text-base"
                                >
                                Request a Demo
                                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                                </motion.button>
                            </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Value Proposition */}
      <section className="py-16 sm:py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Elite-Level Franchise Expertise for Less Than a Single Internal Hire
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto mb-8">
            If you're a franchisor and any of these <strong>franchise management services</strong> speaks to a challenge you're currently facing, 
            Groe Global can step in as your behind-the-scenes powerhouse—delivering elite-level expertise, 
            systems, and <Link to={createPageUrl("Technology")} className="text-[var(--groe-yellow)] hover:underline">franchise technology</Link> for less than the cost of a single internal hire.
          </p>
          <Link to={createPageUrl("Contact")}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 sm:px-10 py-4 sm:py-5 rounded-lg text-lg sm:text-xl font-bold hover:bg-yellow-500 transition-all duration-200 shadow-2xl hover:shadow-3xl inline-flex items-center"
            >
              <Calendar className="w-6 h-6 mr-3" />
              Schedule a Call
              <ArrowRight className="w-6 h-6 ml-3" />
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  );
}
