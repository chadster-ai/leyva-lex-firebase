import React from 'react';
import { Target, Heart, Shield, Award } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Navigate Complexity',
      description: 'We stand beside our clients as fierce advocates and thoughtful advisors.',
    },
    {
      icon: Heart,
      title: 'Human Touch',
      description: 'Elite legal representation with empathy, precision, and integrity.',
    },
    {
      icon: Shield,
      title: 'Trusted Results',
      description: 'Rooted in trust and driven by results that matter.',
    },
    {
      icon: Award,
      title: 'Concierge Service',
      description: 'Anticipating needs before they arise with unmatched attention.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">About The Firm</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-navy mt-2 mb-6">
              More Than Legal Wins—<br />
              <span className="text-gold">Peace of Mind</span>
            </h2>
            
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                At Leyva Lex, we exist to deliver more than just legal wins—we create peace of mind. 
                With a focus on Texas litigation, our mission is to fuse unmatched legal experience 
                with an intimate, concierge-style client service that anticipates needs before they arise.
              </p>
              <p>
                Our mission is to navigate complexity with clarity. We stand beside our clients as 
                fierce advocates and thoughtful advisors, ensuring every client feels seen, heard, 
                and protected throughout their legal journey.
              </p>
              <p>
                Rooted in trust and driven by results, we provide elite legal representation with 
                a human touch. From beginning to end, we guide our clients with empathy, precision, 
                and, above all, integrity.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center mt-8 bg-navy text-white px-8 py-4 rounded font-semibold hover:bg-navy-light transition-colors"
            >
              Schedule a Consultation
            </a>
          </div>

          {/* Right Column - Values Grid */}
          <div className="grid grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-lg font-serif font-bold text-navy mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
