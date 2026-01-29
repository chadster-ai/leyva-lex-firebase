import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <span className="text-3xl font-serif font-bold tracking-tight">
              LEYVA <span className="text-gold">LEX</span>
            </span>
            <p className="text-gray-400 max-w-xs leading-relaxed">
              Premium legal representation in Houston, TX. Fusing unmatched experience with concierge-style client service.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded bg-white/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold text-white mb-6 underline decoration-gold underline-offset-8">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Firm</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Practice Areas</a></li>
              <li><a href="#team" className="hover:text-gold transition-colors">Our Team</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold text-white mb-6 underline decoration-gold underline-offset-8">Practice Areas</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-gold transition-colors">Personal Injury</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Estate Planning</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Property Tax Law</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Business Law</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">IP Law (Soon)</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold text-white mb-6 underline decoration-gold underline-offset-8">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">Stay informed on Texas legal updates and tax law changes.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 outline-none focus:border-gold text-sm"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-gold px-4 rounded text-navy font-bold text-xs hover:bg-gold-light transition-all">
                JOIN
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 Leyva Lex PLLC. All rights reserved. <span className="italic ml-2 text-gold">"Death & Taxes, Texas"</span></p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-gold hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
