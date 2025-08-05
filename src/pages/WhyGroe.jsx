
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  TrendingUp,
  DollarSign,
  Clock,
  Users,
  Building,
  Globe,
  CheckCircle,
  X,
  ArrowRight,
  Calendar,
  Star,
  Award,
  Shield // Added Shield icon for Team Augmentation section
} from "lucide-react";
import { motion } from "framer-motion";

export default function WhyGroe() {
  const [activeComparison, setActiveComparison] = useState('costs');

  useEffect(() => {
    document.title = "Why Choose Groe Global | Franchise Cost Savings & Team Augmentation ROI";
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.content = "Discover why Groe Global delivers up to 60% franchise cost reduction and 75% faster market entry. Compare ROI, see team augmentation benefits, and calculate your savings.";

    // Add keywords meta
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.name = 'keywords';
      document.getElementsByTagName('head')[0].appendChild(keywordsMeta);
    }
    keywordsMeta.content = "franchise cost savings, franchise ROI, team augmentation, franchise efficiency, cost reduction, franchise scalability, franchise investment return";

    // Add comparison schema
    const comparisonSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Franchise Cost Comparison: In-House vs Groe Global",
      "description": "Detailed analysis of cost savings and efficiency gains when choosing Groe Global for franchise management",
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
          "name": "Franchise Cost Management"
        },
        {
          "@type": "Thing",
          "name": "Business Efficiency"
        },
        {
          "@type": "Thing",
          "name": "Team Augmentation"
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
          "name": "Why Groe",
          "item": "https://groeglobal.com/whygroe"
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

    insertSchema(comparisonSchema, 'comparison-schema');
    insertSchema(breadcrumbSchema, 'whygroe-breadcrumb-schema');

    return () => {
      ['comparison-schema', 'whygroe-breadcrumb-schema'].forEach(id => {
        const script = document.getElementById(id);
        if (script) script.remove();
      });
    };
  }, []);

  const comparisonData = {
    costs: {
      title: "Operational Costs",
      inHouse: {
        title: "In-House Team",
        cost: "$2.4M annually",
        items: [
          "VP Operations: $180k",
          "Franchise Managers (3): $240k",
          "Legal Team: $300k",
          "Compliance Officer: $120k",
          "Training Staff (2): $140k",
          "IT Infrastructure: $200k",
          "Office Space & Equipment: $150k",
          "Benefits & Insurance: $480k",
          "Recruitment & Onboarding: $80k",
          "Software Licenses: $60k",
          "Travel & Expenses: $120k",
          "Miscellaneous: $240k"
        ]
      },
      groe: {
        title: "Groe Global",
        cost: "$960k annually",
        savings: "60% cost reduction",
        items: [
          "Complete franchise management",
          "Global compliance expertise",
          "AI-powered automation tools",
          "24/7 support infrastructure",
          "International expansion ready",
          "No hiring or training costs",
          "No office space required",
          "All software included",
          "Immediate scalability",
          "Risk mitigation included"
        ]
      }
    },
    timeline: {
      title: "Time to Market",
      inHouse: {
        title: "Traditional Approach",
        cost: "12-18 months",
        items: [
          "Hire and train team: 3-6 months",
          "Develop processes: 2-3 months",
          "Legal documentation: 3-4 months",
          "System implementation: 2-3 months",
          "Market research: 1-2 months",
          "Regulatory approvals: 2-4 months"
        ]
      },
      groe: {
        title: "Groe Global",
        cost: "30-60 days",
        savings: "75% faster launch",
        items: [
          "Immediate team activation",
          "Pre-built processes ready",
          "Existing legal frameworks",
          "Proven system deployment",
          "Global market intelligence",
          "Established regulatory relationships"
        ]
      }
    },
    quality: {
      title: "Service Quality",
      inHouse: {
        title: "In-House Limitations",
        cost: "Variable quality",
        items: [
          "Learning curve delays",
          "Limited global expertise",
          "Resource constraints",
          "Single market focus",
          "Training inconsistencies",
          "Compliance gaps"
        ]
      },
      groe: {
        title: "Groe Global",
        cost: "Enterprise excellence",
        savings: "Proven track record",
        items: [
          "200+ stores launched successfully",
          "15+ countries experience",
          "95% client retention rate",
          "24/7 global support",
          "AI-powered optimization",
          "Continuous improvement"
        ]
      }
    }
  };

  return (
    <div className="bg-white">
      {/* Enhanced Hero Section */}
      <section className="py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Why Choose<br />
              <span className="text-[var(--groe-yellow)]">Groe Global?</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              The numbers don't lie. See exactly how partnering with Groe Global transforms
              your <strong>franchise operations</strong>, reduces costs, and accelerates growth. Compare our <Link to={createPageUrl("Services")} className="text-[var(--groe-yellow)] hover:underline">franchise management services</Link> with traditional approaches.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced Key Benefits Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: DollarSign,
                metric: "Up to 60%",
                label: "Franchise Cost Reduction",
                description: "Rapid profitability increase through efficient operations"
              },
              {
                icon: Clock,
                metric: "75%",
                label: "Faster Market Launch",
                description: "Enter new franchise markets in weeks, not years"
              },
              {
                icon: Globe,
                metric: "15+",
                label: "Countries Experience",
                description: "Global franchise expansion expertise ready to deploy"
              },
              {
                icon: TrendingUp,
                metric: "95%",
                label: "Client Retention Rate",
                description: "Industry-leading franchise management satisfaction"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-[var(--groe-yellow)]/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-10 h-10 text-[var(--groe-yellow)]" />
                </div>
                <div className="text-4xl font-bold text-[var(--groe-navy)] mb-2">{benefit.metric}</div>
                <div className="text-xl font-semibold text-gray-800 mb-2">{benefit.label}</div>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Comparison */}
      <section className="py-20 bg-[var(--groe-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
              In-House vs. Groe Global
            </h2>
            <p className="text-xl text-gray-600">
              See the real comparison across key business metrics
            </p>
          </div>

          {/* Comparison Tabs */}
          <div className="flex justify-center mb-12">
            <div className="bg-white p-2 rounded-2xl shadow-lg">
              {Object.entries(comparisonData).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => setActiveComparison(key)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                    activeComparison === key
                      ? 'bg-[var(--groe-yellow)] text-[var(--groe-navy)]'
                      : 'text-gray-600 hover:text-[var(--groe-navy)]'
                  }`}
                >
                  {data.title}
                </button>
              ))}
            </div>
          </div>

          {/* Comparison Content */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* In-House */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-red-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                  <X className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{comparisonData[activeComparison].inHouse.title}</h3>
                  <div className="text-red-600 font-semibold text-lg">{comparisonData[activeComparison].inHouse.cost}</div>
                </div>
              </div>
              <ul className="space-y-3">
                {comparisonData[activeComparison].inHouse.items.map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Groe Global */}
            <div className="bg-[var(--groe-navy)] p-8 rounded-3xl shadow-lg border-2 border-[var(--groe-yellow)]">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[var(--groe-yellow)]/20 rounded-xl flex items-center justify-center mr-4">
                  <CheckCircle className="w-6 h-6 text-[var(--groe-yellow)]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{comparisonData[activeComparison].groe.title}</h3>
                  <div className="text-[var(--groe-yellow)] font-semibold text-lg">{comparisonData[activeComparison].groe.cost}</div>
                  {comparisonData[activeComparison].groe.savings && (
                    <div className="text-green-400 font-medium">Up to 60% cost reduction</div>
                  )}
                </div>
              </div>
              <ul className="space-y-3">
                {comparisonData[activeComparison].groe.items.map((item, index) => (
                  <li key={index} className="flex items-start text-gray-200">
                    <CheckCircle className="w-4 h-4 text-[var(--groe-yellow)] mt-1 mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Team Augmentation Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Your Franchise Team, Amplified
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              We don't replace your core team—we extend and enhance it. Instantly double your <strong>franchise operational capacity</strong>
              with highly skilled franchise experts who integrate seamlessly with your existing structure. Discover our full range of <Link to={createPageUrl("Services")} className="text-[var(--groe-navy)] hover:text-[var(--groe-yellow)] font-semibold hover:underline">franchise management services</Link>.
            </p>
          </div>

          {/* Visual Comparison */}
          <div className="mb-16">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Your Core Team */}
              <div className="text-center">
                <div className="bg-[var(--groe-light)] p-8 rounded-3xl border-2 border-gray-200">
                  <div className="w-20 h-20 bg-[var(--groe-navy)]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-[var(--groe-navy)]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--groe-navy)] mb-4">Your Core Team</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>CEO/Founder</li>
                    <li>Operations Manager</li>
                    <li>Sales Director</li>
                    <li>Marketing Lead</li>
                  </ul>
                </div>
              </div>

              {/* Plus Symbol */}
              <div className="text-center">
                <div className="w-16 h-16 bg-[var(--groe-yellow)] rounded-full flex items-center justify-center mx-auto text-3xl font-bold text-[var(--groe-navy)]">
                  +
                </div>
                <p className="text-gray-600 mt-4 font-semibold">Seamlessly Integrated</p>
              </div>

              {/* Groe Augmented Team */}
              <div className="text-center">
                <div className="bg-[var(--groe-navy)] p-8 rounded-3xl border-2 border-[var(--groe-yellow)]">
                  <div className="w-20 h-20 bg-[var(--groe-yellow)]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Building className="w-10 h-10 text-[var(--groe-yellow)]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Groe Augmented Team</h3>
                  <ul className="text-gray-200 space-y-2">
                    <li>Franchise Development Specialists</li>
                    <li>AI Systems Managers</li>
                    <li>Legal & Compliance Experts</li>
                    <li>International Expansion Team</li>
                    <li>Training & Support Coordinators</li>
                    <li>Marketing Automation Specialists</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Results Arrow */}
            <div className="text-center mt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center text-[var(--groe-yellow)] font-bold text-xl"
              >
                <ArrowRight className="w-8 h-8 mr-2" />
                Supercharged Operations
                <ArrowRight className="w-8 h-8 ml-2" />
              </motion.div>
            </div>
          </div>

          {/* Key Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Instant Expertise",
                description: "Gain seasoned professionals without recruitment delays, interviews, or onboarding time. Your augmented team is ready from day one."
              },
              {
                icon: TrendingUp,
                title: "Scalable Capacity",
                description: "Flex up or down as needed without fixed overheads. Scale your operations to match your growth trajectory perfectly."
              },
              {
                icon: DollarSign,
                title: "Massive Cost Savings",
                description: "Save up to 60% compared to hiring equivalent full-time staff. No salaries, benefits, office space, or equipment costs."
              },
              {
                icon: Users,
                title: "Seamless Integration",
                description: "Our team works as a white-label extension of your brand, integrating directly with your existing workflows and systems."
              },
              {
                icon: Shield,
                title: "Zero HR Burden",
                description: "No recruitment headaches, performance management, or employment risks. We handle all team management and accountability."
              },
              {
                icon: Globe,
                title: "Global Expertise",
                description: "Access specialized knowledge in international expansion, compliance, and market entry across 15+ countries."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[var(--groe-light)] p-8 rounded-2xl border border-gray-100"
              >
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mb-6">
                  <benefit.icon className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--groe-navy)] mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Enhanced Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-[var(--groe-navy)] to-[var(--groe-navy)]/90 p-8 sm:p-12 rounded-3xl text-white">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Ready to Transform Your Franchise Operations?
              </h3>
              <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
                Stop struggling with hiring challenges and operational bottlenecks.
                Let us seamlessly extend your team with world-class <strong>franchise management experts</strong>. Get your <Link to={createPageUrl("Contact")} className="text-[var(--groe-yellow)] hover:underline">free franchise consultation</Link>.
              </p>
              <Link to={createPageUrl("Contact")}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-500 transition-all duration-200 inline-flex items-center"
                >
                  <Calendar className="w-6 h-6 mr-3" />
                  Discuss Augmentation
                  <ArrowRight className="w-6 h-6 ml-3" />
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
              What Our Partners Say
            </h2>
            <p className="text-xl text-gray-600">
              Real results from franchise leaders who made the switch
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                quote: "Groe Global transformed our expansion timeline. What would have taken us 2 years internally, they delivered in 6 months. The cost savings alone paid for their services twice over.",
                name: "Sarah Mitchell",
                role: "CEO, TechFranchise",
                company: "50+ locations",
                rating: 5
              },
              {
                quote: "The level of expertise and global reach is unmatched. They handled our European expansion seamlessly while we focused on perfecting our brand. Game-changing partnership.",
                name: "Marcus Chen",
                role: "VP Development, NutritionPlus",
                company: "International expansion",
                rating: 5
              },
              {
                quote: "As a PE firm, we needed operational excellence from day one. Groe Global delivered a world-class franchise infrastructure that scaled with our aggressive growth targets.",
                name: "Jennifer Rodriguez",
                role: "Partner, Growth Capital Partners",
                company: "Portfolio management",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[var(--groe-yellow)] fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-[var(--groe-navy)] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-semibold">{testimonial.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--groe-navy)]">{testimonial.name}</div>
                    <div className="text-[var(--groe-yellow)] text-sm font-medium">{testimonial.role}</div>
                    <div className="text-gray-500 text-sm">{testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator Preview */}
      <section className="py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-6">
              Calculate Your Savings
            </h2>
            <p className="text-xl text-gray-300">
              See your potential ROI with our interactive calculator
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-[var(--groe-yellow)] mb-2">$1.44M</div>
                <div className="text-white">Annual Savings</div>
                <div className="text-gray-300 text-sm">vs. in-house team</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[var(--groe-yellow)] mb-2">12 Months</div>
                <div className="text-white">Faster Launch</div>
                <div className="text-gray-300 text-sm">to new markets</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[var(--groe-yellow)] mb-2">300%</div>
                <div className="text-white">ROI Potential</div>
                <div className="text-gray-300 text-sm">within first year</div>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-300 mb-6">
                *Based on typical 50-location franchise with expansion goals
              </p>
              <Link to={createPageUrl("Contact")}>
                <button className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-200 inline-flex items-center">
                  Get Custom Analysis
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Mitigation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Risk-Free Partnership
            </h2>
            <p className="text-xl text-gray-600">
              We're so confident in our results, we guarantee your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: "Performance Guarantee",
                description: "95% service level agreement with penalty clauses"
              },
              {
                icon: Users,
                title: "Dedicated Team",
                description: "Your own franchise management experts assigned"
              },
              {
                icon: Clock,
                title: "Rapid Response",
                description: "24/7 support with <4 hour response time"
              },
              {
                icon: Building,
                title: "Proven Track Record",
                description: "200+ successful store launches globally"
              }
            ].map((item, index) => (
              <div key={index} className="text-center p-6 bg-[var(--groe-light)] rounded-2xl">
                <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-lg font-bold text-[var(--groe-navy)] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[var(--groe-light)]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[var(--groe-navy)] mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join the franchise leaders who chose efficiency over overhead.
            Let's discuss your specific needs and show you the exact savings.
          </p>
          <Link to={createPageUrl("Contact")}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-10 py-5 rounded-lg text-xl font-bold hover:bg-yellow-500 transition-all duration-200 shadow-2xl hover:shadow-3xl inline-flex items-center"
            >
              <Calendar className="w-6 h-6 mr-3" />
              Schedule ROI Analysis
              <ArrowRight className="w-6 h-6 ml-3" />
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  );
}
