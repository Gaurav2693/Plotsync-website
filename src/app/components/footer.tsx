import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Mail, Linkedin, Twitter, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setIsSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="bg-[#0B1F2A] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-[#00B4D8]/10 to-[#3EE6B0]/10 rounded-2xl p-8 mb-16 border border-white/10"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Stay Updated with PlotSync AI
            </h3>
            <p className="text-white/70 mb-6">
              Get weekly insights on geo-intelligence, product updates, and real estate tech trends.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[#3EE6B0] transition-colors"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-6 py-3 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-medium hover:bg-[#35D19F] transition-colors flex items-center gap-2"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {isSubscribed ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-8 h-8 text-[#3EE6B0]" strokeWidth={2} />
              <div>
                <h3 className="text-xl tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  <span className="font-bold">PlotSync</span>
                  <span className="text-[#3EE6B0] font-bold"> AI</span>
                </h3>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              The operating system for plotted real estate sales.
            </p>
            <p className="text-[#00B4D8] text-sm mb-4">plotsync.in</p>
            
            {/* Social Proof */}
            <div className="bg-white/5 rounded-lg p-3 border border-white/10">
              <p className="text-xs text-white/50 mb-1">Trusted by developers</p>
              <p className="text-lg font-semibold text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>500+ plots tracked</p>
            </div>
          </div>

          {/* Product Column */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Product
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="#features" className="hover:text-[#3EE6B0] transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-[#3EE6B0] transition-colors">Pricing</a></li>
              <li><a href="#integrations" className="hover:text-[#3EE6B0] transition-colors">Integrations</a></li>
              <li><a href="#roadmap" className="hover:text-[#3EE6B0] transition-colors">Roadmap</a></li>
              <li><a href="#updates" className="hover:text-[#3EE6B0] transition-colors">Updates</a></li>
              <li><a href="#demo" className="hover:text-[#3EE6B0] transition-colors">Book Demo</a></li>
            </ul>
          </div>

          {/* Knowledge Hub Column */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Knowledge Hub
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="#case-studies" className="hover:text-[#3EE6B0] transition-colors">Case Studies</a></li>
              <li><a href="#guides" className="hover:text-[#3EE6B0] transition-colors">Product Guides</a></li>
              <li><a href="#blog" className="hover:text-[#3EE6B0] transition-colors">Blog</a></li>
              <li><a href="#insights" className="hover:text-[#3EE6B0] transition-colors">Industry Insights</a></li>
              <li><a href="#webinars" className="hover:text-[#3EE6B0] transition-colors">Webinars</a></li>
            </ul>
          </div>

          {/* Developers Column */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Developers
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link to="/developers" className="hover:text-[#3EE6B0] transition-colors">Developer Platform</Link></li>
              <li><a href="#api-docs" className="hover:text-[#3EE6B0] transition-colors">API Documentation</a></li>
              <li><a href="#developer-preview" className="hover:text-[#3EE6B0] transition-colors">Developer Preview</a></li>
              <li><a href="#webhooks" className="hover:text-[#3EE6B0] transition-colors">Webhooks</a></li>
              <li><a href="#sdks" className="hover:text-[#3EE6B0] transition-colors">SDKs</a></li>
              <li><a href="#status" className="hover:text-[#3EE6B0] transition-colors">System Status</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Company
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="#about" className="hover:text-[#3EE6B0] transition-colors">About Us</a></li>
              <li><a href="#careers" className="hover:text-[#3EE6B0] transition-colors">Careers</a></li>
              <li><a href="#partners" className="hover:text-[#3EE6B0] transition-colors">Partners</a></li>
              <li><a href="#contact" className="hover:text-[#3EE6B0] transition-colors">Contact</a></li>
              <li><a href="#press" className="hover:text-[#3EE6B0] transition-colors">Press Kit</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2026 PlotSync AI. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a href="#mail" className="text-white/60 hover:text-[#3EE6B0] transition-colors">
              <Mail className="w-5 h-5" />
            </a>
            <a href="#linkedin" className="text-white/60 hover:text-[#3EE6B0] transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#twitter" className="text-white/60 hover:text-[#3EE6B0] transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-6 text-sm text-white/40">
            <a href="#privacy" className="hover:text-[#3EE6B0] transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-[#3EE6B0] transition-colors">Terms</a>
            <a href="#security" className="hover:text-[#3EE6B0] transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}