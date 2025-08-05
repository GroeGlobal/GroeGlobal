
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Calculator, TrendingUp, Users, DollarSign, ArrowRight, Calendar, CheckCircle, Info } from "lucide-react";
import { motion } from "framer-motion";

// Comprehensive franchise sector and role data from the provided script
const FRANCHISE_DATA = {
  sectors: {
    food_beverage: {
      label: "Food & Beverage (Brick & Mortar)",
      stages: {
        emerging: {
          min: 1,
          max: 20,
          roles: [
            {role: "Founder/CEO (often covers multiple roles like Franchise Manager/Sales)", count: 1, salary: 0},
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Real Estate/Site Selection Manager", count: 1, salary: 110000},
            {role: "Construction/Buildout Project Manager", count: 1, salary: 105000},
            {role: "Supply Chain Manager", count: 1, salary: 110000}
          ],
          note: "For smaller networks (e.g., 1-10 units), the founder typically handles CEO, operations, and sales roles without additional salary; headcount may be lower as roles are combined."
        },
        growth: {
          min: 21,
          max: 50,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Additional Field Coach", count: 1, salary: 80000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Digital Ads Specialist", count: 1, salary: 85000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Compliance/Food Safety Lead", count: 1, salary: 90000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Real Estate/Site Selection Manager", count: 1, salary: 110000},
            {role: "Construction/Buildout Project Manager", count: 1, salary: 105000},
            {role: "Supply Chain Manager", count: 1, salary: 110000}
          ]
        },
        established: {
          min: 51,
          max: 1000,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 2, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Digital Ads Specialist", count: 1, salary: 85000},
            {role: "Social Media Manager", count: 1, salary: 75000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Compliance/Food Safety Lead", count: 1, salary: 90000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Finance/Accounting Manager", count: 1, salary: 110000},
            {role: "IT/Systems Administrator", count: 1, salary: 95000},
            {role: "HR/Recruitment Manager", count: 1, salary: 100000},
            {role: "Data Analyst", count: 1, salary: 85000},
            {role: "Facilities Manager", count: 1, salary: 85000},
            {role: "Real Estate/Site Selection Manager", count: 1, salary: 110000},
            {role: "Construction/Buildout Project Manager", count: 1, salary: 105000},
            {role: "Supply Chain Manager", count: 1, salary: 110000}
          ]
        }
      }
    },
    retail: {
      label: "Retail (Brick & Mortar)",
      stages: {
        emerging: {
          min: 1,
          max: 20,
          roles: [
            {role: "Founder/CEO (often covers multiple roles like Franchise Manager/Sales)", count: 1, salary: 0},
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Merchandising/Category Manager", count: 1, salary: 90000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Real Estate/Site Selection Manager", count: 1, salary: 110000},
            {role: "Construction/Buildout Project Manager", count: 1, salary: 105000},
            {role: "Inventory & Supply Chain Manager", count: 1, salary: 110000}
          ],
          note: "For smaller networks (e.g., 1-10 units), the founder typically handles CEO, operations, and sales roles without additional salary; headcount may be lower as roles are combined."
        },
        growth: {
          min: 21,
          max: 50,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Additional Field Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Merchandising/Category Manager", count: 1, salary: 90000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Compliance/Loss-Prevention Manager", count: 1, salary: 90000},
            {role: "IT/POS Support Specialist", count: 1, salary: 85000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Real Estate/Site Selection Manager", count: 1, salary: 110000},
            {role: "Construction/Buildout Project Manager", count: 1, salary: 105000},
            {role: "Inventory & Supply Chain Manager", count: 1, salary: 110000}
          ]
        },
        established: {
          min: 51,
          max: 1000,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 2, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Digital Ads Specialist", count: 1, salary: 85000},
            {role: "Merchandise Planner", count: 1, salary: 85000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Compliance/Loss-Prevention Manager", count: 1, salary: 90000},
            {role: "IT/POS Support Specialist", count: 1, salary: 85000},
            {role: "E-Commerce & Omnichannel Manager", count: 1, salary: 110000},
            {role: "Finance/Accounting Manager", count: 1, salary: 110000},
            {role: "HR/Recruitment Manager", count: 1, salary: 100000},
            {role: "Data Analyst", count: 1, salary: 85000},
            {role: "Facilities Manager", count: 1, salary: 85000},
            {role: "Real Estate/Site Selection Manager", count: 1, salary: 110000},
            {role: "Construction/Buildout Project Manager", count: 1, salary: 105000},
            {role: "Inventory & Supply Chain Manager", count: 1, salary: 110000}
          ]
        }
      }
    },
    service_home: {
      label: "Home & Field-Service Brands",
      stages: {
        emerging: {
          min: 1,
          max: 20,
          roles: [
            {role: "Founder/CEO (often covers multiple roles like Franchise Manager/Sales)", count: 1, salary: 0},
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Dispatch/Scheduling Coordinator", count: 1, salary: 60000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Fleet & Equipment Specialist", count: 1, salary: 75000}
          ],
          note: "For smaller networks (e.g., 1-10 units), the founder typically handles CEO, operations, and sales roles without additional salary; headcount may be lower as roles are combined."
        },
        growth: {
          min: 21,
          max: 50,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Additional Field Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Digital Ads Specialist", count: 1, salary: 85000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Compliance/Safety Officer", count: 1, salary: 90000},
            {role: "IT/CRM Specialist", count: 1, salary: 95000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Fleet & Equipment Specialist", count: 1, salary: 75000}
          ]
        },
        established: {
          min: 51,
          max: 1000,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 2, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Digital Ads Specialist", count: 1, salary: 85000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Compliance/Safety Officer", count: 1, salary: 90000},
            {role: "IT/CRM Specialist", count: 1, salary: 95000},
            {role: "HR/Recruitment Manager", count: 1, salary: 100000},
            {role: "Finance/Accounting Manager", count: 1, salary: 110000},
            {role: "Data Analyst", count: 1, salary: 85000},
            {role: "Quality Assurance Manager", count: 1, salary: 95000},
            {role: "Call Center Manager", count: 1, salary: 85000},
            {role: "Supply Chain/Parts Manager", count: 1, salary: 110000}
          ]
        }
      }
    },
    education_childcare: {
      label: "Education & Childcare",
      stages: {
        emerging: {
          min: 1,
          max: 20,
          roles: [
            {role: "Founder/CEO (often covers multiple roles like Franchise Manager/Sales)", count: 1, salary: 0},
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Curriculum & Training Lead", count: 1, salary: 85000},
            {role: "Compliance/Safeguarding Officer", count: 1, salary: 90000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Facilities Manager", count: 1, salary: 85000}
          ],
          note: "For smaller networks (e.g., 1-10 units), the founder typically handles CEO, operations, and sales roles without additional salary; headcount may be lower as roles are combined."
        },
        growth: {
          min: 21,
          max: 50,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Additional Field Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Compliance/Safeguarding Officer", count: 1, salary: 90000},
            {role: "IT/Learning-Platform Specialist", count: 1, salary: 95000},
            {role: "HR/Recruitment Manager", count: 1, salary: 100000},
            {role: "Finance/Accounting Manager", count: 1, salary: 110000},
            {role: "Facilities Manager", count: 1, salary: 85000}
          ]
        },
        established: {
          min: 51,
          max: 1000,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 2, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Digital Ads Specialist", count: 1, salary: 85000},
            {role: "Academic Director", count: 1, salary: 120000},
            {role: "Curriculum & Training Lead", count: 1, salary: 85000},
            {role: "Training Content Developer", count: 1, salary: 80000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Compliance/Safeguarding Officer", count: 1, salary: 90000},
            {role: "IT/Learning-Platform Specialist", count: 1, salary: 95000},
            {role: "HR/Recruitment Manager", count: 1, salary: 100000},
            {role: "Finance/Accounting Manager", count: 1, salary: 110000},
            {role: "Data Analyst", count: 1, salary: 85000},
            {role: "Facilities Manager", count: 1, salary: 85000}
          ]
        }
      }
    },
    fitness_wellness: {
      label: "Fitness & Wellness",
      stages: {
        emerging: {
          min: 1,
          max: 20,
          roles: [
            {role: "Founder/CEO (often covers multiple roles like Franchise Manager/Sales)", count: 1, salary: 0},
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Fitness Programming/Training Lead", count: 1, salary: 85000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Real Estate/Site Selection Manager", count: 1, salary: 110000},
            {role: "Construction/Buildout Project Manager", count: 1, salary: 105000}
          ],
          note: "For smaller networks (e.g., 1-10 units), the founder typically handles CEO, operations, and sales roles without additional salary; headcount may be lower as roles are combined."
        },
        growth: {
          min: 21,
          max: 50,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 1, salary: 80000},
            {role: "Additional Field Coach", count: 1, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Digital Ads Specialist", count: 1, salary: 85000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Compliance/Safety Officer", count: 1, salary: 90000},
            {role: "Supply Chain/Equipment Manager", count: 1, salary: 110000},
            {role: "IT/Membership Systems Specialist", count: 1, salary: 95000},
            {role: "Admin Assistant", count: 1, salary: 50000},
            {role: "Construction/Buildout Project Manager", count: 1, salary: 105000}
          ]
        },
        established: {
          min: 51,
          max: 1000,
          roles: [
            {role: "Franchise Operations Manager", count: 1, salary: 120000},
            {role: "Regional Operations Manager", count: 1, salary: 140000},
            {role: "Field Support Coach", count: 2, salary: 80000},
            {role: "Marketing Manager", count: 1, salary: 90000},
            {role: "Digital Ads Specialist", count: 1, salary: 85000},
            {role: "Social Media Manager", count: 1, salary: 75000},
            {role: "Training & Onboarding Lead", count: 1, salary: 85000},
            {role: "Customer Support Rep", count: 1, salary: 55000},
            {role: "Compliance/Safety Officer", count: 1, salary: 90000},
            {role: "Supply Chain/Equipment Manager", count: 1, salary: 110000},
            {role: "IT/Membership Systems Specialist", count: 1, salary: 95000},
            {role: "HR/Recruitment Manager", count: 1, salary: 100000},
            {role: "Finance/Accounting Manager", count: 1, salary: 110000},
            {role: "Data Analyst", count: 1, salary: 85000},
            {role: "Facilities/Maintenance Manager", count: 1, salary: 85000}
          ]
        }
      }
    }
  }
};

// New data for the Bootstrap Team Builder
const BOOTSTRAP_DATA = {
  qsr: {
    label: "QSR (Quick Service Restaurant)",
    roles: [
      "Franchise Operations Manager",
      "Field Support Coach",
      "Marketing Manager"
    ],
  },
  retail: {
    label: "Retail",
    roles: [
      "Franchise Operations Manager",
      "Field Support Coach",
      "Marketing Manager"
    ],
  },
  simple_service: { // Not directly mapped from FRANCHISE_DATA sectors
    label: "Simple Service",
    roles: [
      "Franchise Operations Manager",
      "Marketing Manager"
    ],
  },
  complex_service: {
    label: "Complex Service",
    roles: [
      "Franchise Operations Manager",
      "Field Support Coach",
      "Technical Support Lead"
    ],
  }
};

// Create a unified salary map from the detailed FRANCHISE_DATA
const allRoles = Object.values(FRANCHISE_DATA.sectors)
  .flatMap(sector => Object.values(sector.stages))
  .flatMap(stage => stage.roles);

const uniqueRoles = [...new Map(allRoles.map(item => [item.role, item])).values()];

const ROLE_SALARIES = uniqueRoles.reduce((acc, role) => {
  if (role.salary > 0) {
    acc[role.role] = role.salary;
  }
  return acc;
}, {});

// Mapping FRANCHISE_DATA sectors to BOOTSTRAP_DATA types
const sectorToBootstrapMap = {
    food_beverage: 'qsr',
    retail: 'retail',
    service_home: 'complex_service',
    education_childcare: 'complex_service',
    fitness_wellness: 'complex_service'
};

export default function ROICalculator() {
  const [inputs, setInputs] = useState({
    sector: '',
    currentFranchisees: '',
    futureFranchisees: ''
  });
  
  const [results, setResults] = useState(null);

  useEffect(() => {
    document.title = "ROI Calculator | Franchise HQ Cost Analysis - Groe Global";
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.content = "Calculate your franchise HQ staffing costs and potential savings with Groe Global. Compare traditional hiring vs our managed solution across different sectors and franchise sizes.";
  }, []);

  const getStageForCount = (count) => {
    if (count >= 1 && count <= 20) return "emerging";
    if (count >= 21 && count <= 50) return "growth";
    if (count >= 51) return "established";
    return null;
  };

  const calculateCosts = (franchiseeCount, sector) => {
    const stageKey = getStageForCount(franchiseeCount);
    if (!stageKey || !FRANCHISE_DATA.sectors[sector]) return { roles: [], totalCost: 0, totalHeadcount: 0, note: '' };

    const stage = FRANCHISE_DATA.sectors[sector].stages[stageKey];
    
    const rolesWithCalculations = stage.roles.map(role => ({
      ...role,
      totalSalary: role.count * role.salary
    }));
    
    const totalCost = rolesWithCalculations.reduce((sum, role) => sum + role.totalSalary, 0);
    const totalHeadcount = rolesWithCalculations.reduce((sum, role) => sum + role.count, 0);
    
    return { 
      roles: rolesWithCalculations, 
      totalCost, 
      totalHeadcount,
      note: stage.note || ''
    };
  };

  const handleCalculate = () => {
    const { sector, currentFranchisees, futureFranchisees } = inputs;
    
    if (!sector || currentFranchisees === '' || futureFranchisees === '') {
      alert('Please fill in all fields');
      return;
    }
    
    const current = parseInt(currentFranchisees);
    const future = parseInt(futureFranchisees);
    
    if (isNaN(current) || isNaN(future) || current < 0 || future < 0) {
        alert('Please enter valid numbers for franchisee counts.');
        return;
    }

    if (future < current) {
      alert('Future franchisee count must be greater than or equal to current count');
      return;
    }
    
    const currentCosts = calculateCosts(current, sector);
    const futureCosts = calculateCosts(future, sector);
    
    const currentGroeFee = currentCosts.totalCost * 0.48;
    const futureGroeFee = futureCosts.totalCost * 0.48;

    const currentSavings = currentCosts.totalCost - currentGroeFee;
    const futureSavings = futureCosts.totalCost - futureGroeFee;

    let bootstrapTeam = null;
    // Only calculate bootstrap team if current franchisees is in the 'emerging' stage (1-20)
    if (current > 0 && current <= 20) {
        const bootstrapType = sectorToBootstrapMap[sector];
        if (bootstrapType && BOOTSTRAP_DATA[bootstrapType]) {
            const bootstrapRolesData = BOOTSTRAP_DATA[bootstrapType];
            const rolesWithSalaries = bootstrapRolesData.roles.map(roleName => {
                const salary = ROLE_SALARIES[roleName] || 0; // Default to 0 if salary not found
                return { role: roleName, salary };
            });
            const totalCost = rolesWithSalaries.reduce((sum, role) => sum + role.salary, 0);
            
            // Check if the special case "Technical Support Lead" is present with no salary
            const hasMissingSalary = bootstrapRolesData.roles.includes("Technical Support Lead") && !ROLE_SALARIES["Technical Support Lead"];

            bootstrapTeam = {
                roles: rolesWithSalaries,
                totalCost,
                totalHeadcount: rolesWithSalaries.length,
                note: hasMissingSalary ? "Salary for 'Technical Support Lead' is not available. Total cost shown is incomplete." : null
            };
        }
    }
    
    setResults({
      sector: FRANCHISE_DATA.sectors[sector].label,
      currentFranchisees: current,
      futureFranchisees: future,
      currentCosts,
      futureCosts,
      currentGroeFee,
      futureGroeFee,
      currentSavings,
      futureSavings,
      bootstrapTeam
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-[var(--groe-navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Franchise HQ<br />
              <span className="text-[var(--groe-yellow)]">Cost Calculator</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Benchmark your franchise headquarters staffing needs and costs against industry standards. 
              See exactly how much you could save with Groe Global's managed solution.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="p-6 sm:p-10">
                    <div className="flex items-center mb-8">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[var(--groe-yellow)]/10 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                        <Calculator className="w-6 h-6 sm:w-8 sm:h-8 text-[var(--groe-yellow)]" />
                        </div>
                        <div>
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--groe-navy)]">Calculate Your HQ Costs</h2>
                        <p className="text-gray-600 text-sm sm:text-base">Enter your details to see staffing recommendations</p>
                        </div>
                    </div>

                    {/* Input form with responsive adjustments */}
                    <div className="grid md:grid-cols-3 gap-4 sm:gap-6 mb-8">
                        <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Franchise Sector</label>
                        <select 
                            value={inputs.sector}
                            onChange={(e) => setInputs({...inputs, sector: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent text-base"
                        >
                            <option value="">Select your sector</option>
                            {Object.entries(FRANCHISE_DATA.sectors).map(([key, sector]) => (
                              <option key={key} value={key}>{sector.label}</option>
                            ))}
                        </select>
                        </div>
                        
                        <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Current Franchisees</label>
                        <input 
                            type="number"
                            value={inputs.currentFranchisees}
                            onChange={(e) => setInputs({...inputs, currentFranchisees: e.target.value})}
                            placeholder="e.g., 10"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent text-base"
                        />
                        </div>
                        
                        <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Projected in 3 Years</label>
                        <input 
                            type="number"
                            value={inputs.futureFranchisees}
                            onChange={(e) => setInputs({...inputs, futureFranchisees: e.target.value})}
                            placeholder="e.g., 50"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--groe-yellow)] focus:border-transparent text-base"
                        />
                        </div>
                    </div>

                    <motion.button
                        onClick={handleCalculate}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full md:col-span-3 bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
                    >
                        <TrendingUp className="w-5 h-5 mr-3" />
                        Calculate ROI
                    </motion.button>
                    </div>
                </div>

                {/* Results Section with responsive adjustments */}
                {results && (
                    <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mt-12"
                    >
                      {/* Current State */}
                      <div className="bg-[var(--groe-light)] rounded-3xl p-6 sm:p-8 mb-8">
                        <h3 className="text-xl sm:text-2xl font-bold text-[var(--groe-navy)] mb-4">
                          Based on US statistics, a {results.sector.toLowerCase()} franchise with {results.currentFranchisees} locations should have the following HQ staff complement:
                        </h3>
                        
                        {results.currentCosts.note && (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-6">
                            <p className="text-blue-800 text-sm">
                              <strong>Note:</strong> {results.currentCosts.note}
                            </p>
                          </div>
                        )}
                        
                        <div className="grid lg:grid-cols-2 gap-8">
                          <div>
                            <div className="space-y-3 mb-6">
                              {results.currentCosts.roles.map((roleData, index) => (
                                <div key={index} className="flex flex-col sm:flex-row justify-between sm:items-center p-3 bg-white rounded-lg">
                                  <div className="mb-2 sm:mb-0">
                                    <span className="font-medium text-gray-700">{roleData.role}</span>
                                    {roleData.count > 1 && (
                                      <span className="text-sm text-gray-500 ml-2">x{roleData.count}</span>
                                    )}
                                  </div>
                                  <span className="font-semibold text-[var(--groe-navy)] text-right sm:text-left">
                                    {roleData.salary > 0 ? formatCurrency(roleData.totalSalary) : 'No additional salary'}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex flex-col justify-center space-y-4">
                            <div className="bg-white p-6 rounded-2xl text-center">
                              <div className="text-2xl sm:text-3xl font-bold text-[var(--groe-navy)] mb-2">
                                {results.currentCosts.totalHeadcount} People
                              </div>
                              <div className="text-gray-600">Total Headcount</div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl text-center">
                              <div className="text-3xl sm:text-4xl font-bold text-[var(--groe-navy)] mb-2">
                                {formatCurrency(results.currentCosts.totalCost)}
                              </div>
                              <div className="text-gray-600">Estimated Annual Wage Bill</div>
                            </div>
                          </div>
                        </div>

                        {/* Bootstrap Team Information with responsive adjustments */}
                        {results.bootstrapTeam && (
                            <div className="mt-8 bg-indigo-50 border border-indigo-200 rounded-2xl p-4 sm:p-6">
                                <div className="flex items-start">
                                    <Info className="w-6 h-6 sm:w-5 sm:h-5 text-indigo-600 mr-3 mt-1 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-base sm:text-lg font-bold text-indigo-900">Common Bootstrap Approach</h4>
                                        <p className="text-indigo-700 mb-4 text-sm sm:text-base">For emerging brands, a leaner "bootstrap" team is often used to manage initial costs. While the team above is recommended for sustainable growth, here is a common starting point:</p>
                                    </div>
                                </div>
                                {results.bootstrapTeam.note && (
                                    <div className="bg-orange-100 border-l-4 border-orange-500 text-orange-700 p-3 my-3 text-sm" role="alert">
                                        <p>{results.bootstrapTeam.note}</p>
                                    </div>
                                )}
                                <div className="grid sm:grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                      {results.bootstrapTeam.roles.map((roleData, index) => (
                                          <div key={index} className="flex justify-between items-center p-2 bg-white rounded-md text-sm">
                                              <span className="font-medium text-gray-700">{roleData.role}</span>
                                              <span className="font-semibold text-indigo-900">
                                                  {roleData.salary > 0 ? formatCurrency(roleData.salary) : "N/A"}
                                              </span>
                                          </div>
                                      ))}
                                  </div>
                                  <div className="bg-white p-4 rounded-md text-center flex flex-col justify-center">
                                      <div className="text-xl sm:text-2xl font-bold text-indigo-900 mb-1">
                                          {formatCurrency(results.bootstrapTeam.totalCost)}
                                      </div>
                                      <div className="text-sm text-indigo-700">Bootstrap Annual Wage Bill</div>
                                  </div>
                                </div>
                            </div>
                        )}
                      </div>

                      {results.futureFranchisees > results.currentFranchisees && (
                        <div className="grid lg:grid-cols-2 gap-8 mb-8">
                            {/* Future HQ */}
                            <div className="bg-[var(--groe-light)] rounded-3xl p-6 sm:p-8">
                                <h3 className="text-xl sm:text-2xl font-bold text-[var(--groe-navy)] mb-4">Future HQ ({results.futureFranchisees} Locations)</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center bg-white p-4 rounded-xl">
                                        <span className="font-semibold text-gray-700">Est. Annual Wage Bill</span>
                                        <span className="text-xl sm:text-2xl font-bold text-[var(--groe-navy)]">{formatCurrency(results.futureCosts.totalCost)}</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-white p-4 rounded-xl">
                                        <span className="font-semibold text-gray-700">Est. Headcount</span>
                                        <span className="text-xl sm:text-2xl font-bold text-[var(--groe-navy)]">{results.futureCosts.totalHeadcount}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Groe Global Savings */}
                            <div className="bg-[var(--groe-navy)] text-white rounded-3xl p-6 sm:p-8">
                                <h3 className="text-xl sm:text-2xl font-bold text-[var(--groe-yellow)] mb-4">Your Groe Global Alternative</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center bg-white/10 p-4 rounded-xl">
                                        <span className="font-semibold">Est. Annual Fee</span>
                                        <span className="text-xl sm:text-2xl font-bold text-white">{formatCurrency(results.futureGroeFee)}</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-[var(--groe-yellow)] text-[var(--groe-navy)] p-4 rounded-xl">
                                        <span className="font-semibold">Annual Savings</span>
                                        <span className="text-xl sm:text-2xl font-bold">{formatCurrency(results.futureSavings)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                      )}

                      <div className="text-center space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
                          <Link to={createPageUrl("Contact")}>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-200 inline-flex items-center"
                            >
                              <Calendar className="w-5 h-5 mr-2" />
                              Book a Consultation
                            </motion.button>
                          </Link>
                          
                          <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[var(--groe-navy)] transition-all duration-200 inline-flex items-center">
                            Get Full Report
                            <ArrowRight className="w-5 h-5 ml-2" />
                          </button>
                      </div>
                    </motion.div>
                )}
            </motion.div>

          {/* Benefits Section with responsive adjustments */}
          <div className="mt-16">
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--groe-navy)] mb-8 text-center">
              Why Choose Groe Global Over Building In-House?
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: DollarSign,
                  title: "Cost Savings",
                  description: "Up to 60% less than equivalent in-house team"
                },
                {
                  icon: TrendingUp,
                  title: "Instant Expertise",
                  description: "No recruitment delays or learning curves"
                },
                {
                  icon: Users,
                  title: "Scalable Team",
                  description: "Flex up or down as your network grows"
                },
                {
                  icon: CheckCircle,
                  title: "Proven Results",
                  description: "200+ franchise locations launched successfully"
                }
              ].map((benefit, index) => (
                <div key={index} className="text-center p-6 bg-[var(--groe-light)] rounded-2xl">
                  <div className="w-12 h-12 bg-[var(--groe-yellow)]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-6 h-6 text-[var(--groe-yellow)]" />
                  </div>
                  <h4 className="font-bold text-[var(--groe-navy)] mb-2">{benefit.title}</h4>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
