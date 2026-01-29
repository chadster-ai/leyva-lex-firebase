import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Houston, Texas', 'By Appointment Only'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['(713) 555-0123', 'Mon-Fri 9am-6pm'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@leyvalex.com', 'We respond within 24hrs'],
    },
    {
      icon: Clock,
      title: 'Availability',
      details: ['24/7 Emergency Line', 'Weekend Consultations'],
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <div>
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-navy mt-2 mb-6">
              Schedule Your Free Consultation
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Ready to discuss your legal needs? Contact us today for a confidential consultation. 
              Our team is here to help you navigate your legal journey with clarity and confidence.
            </p>

            {/* Contact Cards */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="bg-white p-5 rounded-xl border border-gray-100">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <h4 className="font-semibold text-navy mb-1">{item.title}</h4>
                  {item.details.map((detail, i) => (
                    <p key={i} className="text-gray-500 text-sm">{detail}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-2xl font-serif font-bold text-navy mb-6">Send Us a Message</h3>
            
            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">How Can We Help?</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-gray-600">
                  <option>Select a service...</option>
                  <option>Personal Injury</option>
                  <option>Estate Planning</option>
                  <option>Property Tax</option>
                  <option>Business Law</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your situation..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-navy px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gold-light transition-all flex items-center justify-center"
              >
                Send Message
                <Send size={18} className="ml-2" />
              </button>

              <p className="text-center text-gray-500 text-sm">
                Your information is confidential and protected by attorney-client privilege.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
