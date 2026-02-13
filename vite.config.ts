import { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Send, Microscope } from 'lucide-react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry. We will respond within two business days.');
    setFormData({ name: '', email: '', organization: '', message: '' });
  };

  return (
    <section ref={sectionRef} id="contact" className="relative bg-[#0B0F17] py-20 md:py-28">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#111827]/50 pointer-events-none" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Content */}
          <div className={`lg:col-span-2 space-y-8 transition-all duration-700 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
          }`}>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#F4F6FB] mb-4">
                Get in Touch
              </h2>
              <p className="text-[#A9B3C2] text-base leading-relaxed">
                Interested in licensing, clinical partnerships, or investor materials? Send a message and we'll respond within two business days.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#2EC4B6]/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#2EC4B6]" />
                </div>
                <div>
                  <span className="text-[#A9B3C2] text-xs uppercase tracking-wider block">Email</span>
                  <span className="text-[#F4F6FB] text-sm">partners@biolasik-enhancement.io</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#2EC4B6]/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#2EC4B6]" />
                </div>
                <div>
                  <span className="text-[#A9B3C2] text-xs uppercase tracking-wider block">Location</span>
                  <span className="text-[#F4F6FB] text-sm">Salt Lake City, UT / Global Partnerships</span>
                </div>
              </div>
            </div>

            {/* Logo */}
            <div className="pt-8 border-t border-[rgba(244,246,251,0.08)]">
              <div className="flex items-center gap-2">
                <Microscope className="w-6 h-6 text-[#2EC4B6]" />
                <span className="text-lg font-bold text-[#F4F6FB]">BioLASIK</span>
              </div>
              <p className="text-[#A9B3C2] text-xs mt-2">
                The Next Generation of Corneal Healing
              </p>
            </div>
          </div>

          {/* Form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
          }`}>
            <form onSubmit={handleSubmit} className="content-card space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-[#A9B3C2] text-xs uppercase tracking-wider block mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0F17] border border-[rgba(244,246,251,0.08)] text-[#F4F6FB] text-sm focus:outline-none focus:border-[#2EC4B6] transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-[#A9B3C2] text-xs uppercase tracking-wider block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0F17] border border-[rgba(244,246,251,0.08)] text-[#F4F6FB] text-sm focus:outline-none focus:border-[#2EC4B6] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#A9B3C2] text-xs uppercase tracking-wider block mb-2">
                  Organization
                </label>
                <input
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#0B0F17] border border-[rgba(244,246,251,0.08)] text-[#F4F6FB] text-sm focus:outline-none focus:border-[#2EC4B6] transition-colors"
                  placeholder="Company or institution"
                />
              </div>

              <div>
                <label className="text-[#A9B3C2] text-xs uppercase tracking-wider block mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#0B0F17] border border-[rgba(244,246,251,0.08)] text-[#F4F6FB] text-sm focus:outline-none focus:border-[#2EC4B6] transition-colors resize-none"
                  placeholder="Tell us about your interest..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                Send Inquiry
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-[rgba(244,246,251,0.08)] text-center">
          <p className="text-[#A9B3C2] text-xs">
            2024 BioLASIK Enhancement. All rights reserved. | Bridging laser precision with regenerative medicine.
          </p>
        </div>
      </div>
    </section>
  );
}
