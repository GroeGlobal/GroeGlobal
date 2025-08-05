
import React, { useEffect } from "react";
import { Users, Globe, Award, TrendingUp, Building, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Assuming react-router-dom is used for <Link>

// Helper function for creating URLs. In a real application, this would likely be part of a router setup.
const createPageUrl = (pageName) => {
  // Simple conversion: e.g., "Services" -> "/services"
  return `/${pageName.toLowerCase()}`;
};

export default function About() {
  useEffect(() => {
    document.title = "About Groe Global | Franchise Management Mission & Global Network";
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.content = "Learn about Groe Global's mission to solve franchise scalability challenges. Discover our franchise expertise, global network, and AI-powered ecosystem combining human knowledge with technology.";

    // Add keywords meta
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.name = 'keywords';
      document.getElementsByTagName('head')[0].appendChild(keywordsMeta);
    }
    keywordsMeta.content = "about groe global, franchise management company, franchise expertise, global franchise network, AI franchise solutions, franchise scalability, team augmentation";

    // Enhanced AboutPage schema
    const aboutSchema = {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About Groe Global - Franchise Management Experts",
      "description": "Learn about our mission to solve franchise scalability challenges through expert team augmentation and AI-powered solutions",
      "mainEntity": {
        "@type": "Organization",
        "name": "Groe Global",
        "foundingDate": "2019",
        "description": "Leading franchise management company built to solve franchise scalability challenges with AI-powered infrastructure and expert team augmentation services",
        "numberOfEmployees": "50+",
        "specialty": "Franchise Management and Operations",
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
          },
          {
            "@type": "Place",
            "name": "Middle East"
          },
          {
            "@type": "Place",
            "name": "Africa"
          },
          {
            "@type": "Place",
            "name": "South America"
          }
        ],
        "award": [
          "95% Client Retention Rate",
          "200+ Franchise Stores Successfully Launched",
          "15+ Countries Operational Experience"
        ]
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
          "name": "About",
          "item": "https://groeglobal.com/about"
        }
      ]
    };

    // Insert schema function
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

    insertSchema(aboutSchema, 'about-schema');
    insertSchema(breadcrumbSchema, 'about-breadcrumb-schema');

    return () => {
      const aboutScript = document.getElementById('about-schema');
      if (aboutScript) aboutScript.remove();
      const breadcrumbScript = document.getElementById('about-breadcrumb-schema');
      if (breadcrumbScript) breadcrumbScript.remove();
    };
  }, []);

  return (
    <div className="bg-white">
      {/* Enhanced Hero Section */}
      <section className="py-16 sm:py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Built for Franchise Scale.<br />
              <span className="text-[var(--groe-yellow)]">Engineered for Excellence.</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Groe Global emerged from the critical need to solve <strong>franchise scalability challenges</strong> that traditional
              management firms couldn't address. We're the comprehensive <Link to={createPageUrl("Services")} className="text-[var(--groe-yellow)] hover:underline">franchise infrastructure partner</Link> that grows with you—from startup to global enterprise.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced Origin Story with internal links */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-8">
                From Industry Frustration to Revolutionary Franchise Innovation
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  After witnessing countless <strong>franchise brands</strong> struggle with operational overhead,
                  compliance complexity, and expansion bottlenecks, our founders identified a critical
                  gap in the market: no one was building the modern, <Link to={createPageUrl("Technology")} className="text-[var(--groe-navy)] hover:text-[var(--groe-yellow)] font-semibold hover:underline">AI-powered franchise infrastructure</Link>
                  that growing franchise brands desperately needed.
                </p>
                <p>
                  Traditional <strong>franchise management firms</strong> offered cookie-cutter solutions that didn't scale.
                  Private equity firms focused solely on financial engineering without operational excellence.
                  Consulting firms provided advice but no implementation. Meanwhile, franchise brands
                  were drowning in operational complexity while trying to grow.
                </p>
                <p>
                  <strong>So we built the solution ourselves.</strong> A comprehensive <Link to={createPageUrl("Services")} className="text-[var(--groe-navy)] hover:text-[var(--groe-yellow)] font-semibold hover:underline">franchise infrastructure platform</Link> that combines deep operational expertise with cutting-edge AI technology—designed
                  specifically for the modern franchise landscape.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-[var(--groe-light)] p-8 sm:p-12 rounded-3xl">
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Building className="w-8 h-8 text-[var(--groe-yellow)]" />
                    </div>
                    <div className="text-2xl font-bold text-[var(--groe-navy)]">2019</div>
                    <div className="text-gray-600">Founded</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Globe className="w-8 h-8 text-[var(--groe-yellow)]" />
                    </div>
                    <div className="text-2xl font-bold text-[var(--groe-navy)]">15+</div>
                    <div className="text-gray-600">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-[var(--groe-yellow)]" />
                    </div>
                    <div className="text-2xl font-bold text-[var(--groe-navy)]">200+</div>
                    <div className="text-gray-600">Stores Launched</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="w-8 h-8 text-[var(--groe-yellow)]" />
                    </div>
                    <div className="text-2xl font-bold text-[var(--groe-navy)]">95%</div>
                    <div className="text-gray-600">Client Retention</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Groe Ecosystem section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-6">
              The Groe Franchise Ecosystem: Human Expertise Meets AI Innovation
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Two specialized companies working in perfect harmony to deliver the world's most advanced 
              <strong>franchise infrastructure platform</strong>—combining seasoned human expertise with cutting-edge <Link to={createPageUrl("Technology")} className="text-[var(--groe-navy)] hover:text-[var(--groe-yellow)] font-semibold hover:underline">AI franchise automation</Link>.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Enhanced Groe Global */}
            <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-[var(--groe-navy)]/10 rounded-2xl flex items-center justify-center mr-4">
                  <Building className="w-8 h-8 text-[var(--groe-navy)]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[var(--groe-navy)]">Groe Global</h3>
                  <p className="text-[var(--groe-yellow)] font-semibold">Full-Service Franchise Operations Excellence</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Your comprehensive <strong>franchise management partner</strong>. We handle all operational complexities—from
                compliance and expansion to franchisee support—so you can focus exclusively on brand growth and strategic direction.
              </p>
              <ul className="space-y-3">
                {[
                  "End-to-end franchise operations management",
                  "International franchise expansion and market entry services",
                  "Franchisee recruitment, training, and ongoing support systems",
                  "Legal compliance and regulatory risk management", 
                  "Store buildout coordination and project management"
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-[var(--groe-yellow)] rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Enhanced Groe Technologies */}
            <div className="bg-[var(--groe-navy)] p-6 sm:p-10 rounded-3xl text-white">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mr-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Groe Technologies</h3>
                  <p className="text-[var(--groe-yellow)] font-semibold">AI-Powered Franchise Platform Infrastructure</p>
                </div>
              </div>
              <p className="text-gray-200 mb-6 leading-relaxed">
                Cutting-edge <strong>AI franchise tools</strong> and automation systems that power modern franchise operations.
                From intelligent marketing automation to predictive compliance monitoring, <Link to={createPageUrl("Technology")} className="text-[var(--groe-yellow)] hover:underline">franchise technology</Link> that adapts and scales with your growth.
              </p>
              <ul className="space-y-3">
                {[
                  "AI-driven marketing automation and lead generation",
                  "Intelligent franchisee onboarding and training systems",
                  "Automated compliance monitoring and risk assessment",
                  "Voice assistant integration for customer and franchisee support",
                  "Predictive analytics and performance optimization platform"
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-200">
                    <div className="w-2 h-2 bg-[var(--groe-yellow)] rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-8">
              Together, they create an unstoppable combination: seasoned <strong>franchise expertise</strong> enhanced by AI precision—delivering results that neither human-only nor technology-only solutions can achieve alone.
            </p>
          </div>
        </div>
      </section>

      {/* Global Operations Network */}
      <section className="py-16 sm:py-20 bg-[var(--groe-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-6">
              Our Global Operations Network
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              24/7 support infrastructure spanning the globe—ensuring your franchise operations
              never sleep, regardless of time zones or geographic boundaries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                region: "North America",
                coverage: "United States, Canada, Mexico"
              },
              {
                region: "Europe",
                coverage: "UK, European Union, Scandinavia"
              },
              {
                region: "Asia-Pacific",
                coverage: "East & SE Asia, Australia, NZ"
              },
              {
                region: "Caribbean & South America",
                coverage: "Latin America & Caribbean Nations"
              },
              {
                region: "Middle East",
                coverage: "GCC & Levant Regions"
              },
              {
                region: "Africa",
                coverage: "North, West, East & Southern Africa"
              }
            ].map((region, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="w-12 h-12 bg-[var(--groe-yellow)]/10 rounded-xl flex items-center justify-center mb-4 flex-shrink-0">
                  <Globe className="w-6 h-6 text-[var(--groe-yellow)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--groe-navy)] mb-2">{region.region}</h3>
                <p className="text-gray-500 text-sm">{region.coverage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
