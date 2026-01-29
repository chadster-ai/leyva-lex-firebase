import React from 'react';
import { Scale, FileText, Home, Briefcase, Lightbulb, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Scale,
      title: 'Injury Law',
      description: 'Dedicated advocacy for personal injury victims—car accidents, slip and fall, medical malpractice, workplace injuries, and wrongful death. We fight for the compensation you deserve.',
    },
    {
      icon: FileText,
      title: 'Estate Planning',
      description: 'Comprehensive estate planning including wills, powers of attorney, and advance healthcare directives. Protect your legacy and provide for your loved ones.',
    },
    {
      icon: Home,
      title: 'Property Tax Law',
      description: 'Strategic property tax appeals and protests. We challenge overvaluations, negotiate settlements, and ensure exemptions are properly applied for Texas property owners.',
    },
    {
      icon: Briefcase,
      title: 'Business Law',
      description: 'From entity formation to contracts to disputes. LLCs, corporations, partnerships, mergers, acquisitions, and succession planning. We provide the legal foundation your business needs.',
    },
    {
      icon: Lightbulb,
      title: 'IP Law',
      badge: 'Coming Soon',
      description: 'Protect your intellectual property with trademark, copyright, and patent services. Safeguard your innovations and brand identity.',
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-navy mt-2 mb-4">
            Legal Service Offerings
          </h2>
          <p className="text-gray-600 text-lg">
            At Leyva Lex PLLC, we provide comprehensive legal services tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gold/30"
            >
              <div className="w-14 h-14 bg-navy/5 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors">
                <service.icon className="w-7 h-7 text-navy group-hover:text-gold transition-colors" />
              </div>
              
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-xl font-serif font-bold text-navy">{service.title}</h3>
                {service.badge && (
                  <span className="text-xs bg-gold/10 text-gold px-2 py-1 rounded font-medium">
                    {service.badge}
                  </span>
                )}
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
              
              <a href="#contact" className="inline-flex items-center text-navy font-semibold hover:text-gold transition-colors">
                Learn More <ArrowRight size={16} className="ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
