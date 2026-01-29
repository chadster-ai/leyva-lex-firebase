import React from 'react';
import { Linkedin, Mail } from 'lucide-react';

const Team: React.FC = () => {
  const team = [
    {
      name: 'Jose Uryel Leyva',
      role: 'CEO & Lead Attorney',
      bio: 'With more than a decade of combined experience in tax consulting and legal practice, Uryel brings a unique, dual-lens perspective that allows him to understand both the financial and legal complexities his clients face. J.D. from South Texas College of Law, MBA from UT Austin McCombs.',
      initials: 'JL',
    },
    {
      name: 'Natalia Miralles',
      role: 'Chief Financial Officer',
      bio: 'Over a decade of experience in consulting, accounting, and financial operations at top firms. Oversees financial strategy and operational performance. B.B.A. in International Business from University of Houston–Downtown.',
      initials: 'NM',
    },
    {
      name: 'Brett Emerson, MBA',
      role: 'COO & Business Strategy',
      bio: '20+ years of leadership in hospitality, private clubs, and professional sports operations. MBA from UT Austin McCombs, MIT COO Executive Program. Former All-American collegiate tennis player.',
      initials: 'BE',
    },
  ];

  return (
    <section id="team" className="py-20 lg:py-32 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Leadership</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-2 mb-4">
            Death & Taxes Legal Team
          </h2>
          <p className="text-gray-400 text-lg">
            Our team is built on a strong foundation of legal, financial, and operational expertise. 
            Together, we deliver comprehensive, client-focused solutions with precision and care.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-8 hover:border-gold/30 transition-all group"
            >
              {/* Avatar Placeholder */}
              <div className="w-24 h-24 bg-gradient-to-br from-gold to-gold-light rounded-full flex items-center justify-center mx-auto mb-6 text-navy font-serif font-bold text-2xl">
                {member.initials}
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-serif font-bold text-white mb-1">{member.name}</h3>
                <p className="text-gold font-medium mb-4">{member.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{member.bio}</p>
                
                <div className="flex justify-center space-x-3">
                  <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                    <Linkedin size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
