import React from 'react';
import { ArrowRight, Scale, Shield, Clock, Users } from 'lucide-react';

const Hero: React.FC = () => {
  const stats = [
    { icon: Users, value: '500+', label: 'Clients Served' },
    { icon: Clock, value: '15+', label: 'Years Experience' },
    { icon: Scale, value: '98%', label: 'Success Rate' },
    { icon: Shield, value: '24/7', label: 'Availability' },
  ];

  return (
    <section className="relative min-h-screen bg-navy text-white pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy opacity-90" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur border border-white/10 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="text-sm text-gray-300">Houston's Trusted Legal Partners</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
            Smart Legal Solutions for the Inevitable:{' '}
            <span className="text-gold">Death & Taxes</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
            Comprehensive legal counsel in Estate Planning, Tax Law, Business Formation, 
            and Personal Injury. Protecting your legacy, your assets, and your future.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a 
              href="#contact"
              className="inline-flex items-center justify-center bg-gold text-navy px-8 py-4 rounded font-semibold text-lg hover:bg-gold-light transition-all hover:shadow-lg hover:shadow-gold/20"
            >
              Book a Consult
              <ArrowRight className="ml-2" size={20} />
            </a>
            <a 
              href="#services"
              className="inline-flex items-center justify-center border-2 border-white/20 text-white px-8 py-4 rounded font-semibold text-lg hover:border-gold hover:text-gold transition-colors"
            >
              Our Services
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center md:text-left p-4 bg-white/5 backdrop-blur rounded-lg border border-white/5">
                <stat.icon className="w-6 h-6 text-gold mb-2 mx-auto md:mx-0" />
                <div className="text-2xl md:text-3xl font-bold text-gold">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
