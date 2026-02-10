import { Link } from 'react-router';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

export function Home2Footer() {
  return (
    <footer className="bg-[#0B1F2A] border-t border-white/10 py-16 px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-1">
            <Link to="/" className="inline-block mb-4">
              <h2 className="font-['Montserrat',sans-serif] font-bold text-[18px]">
                <span className="text-white">PlotSync</span>
                <span className="text-[#3EE6B0]"> AI</span>
              </h2>
            </Link>
            <p className="font-['Inter',sans-serif] text-[14px] leading-[22px] text-white/60 mb-6">
              plotsync.in
            </p>
          </div>

          {/* Product Column */}
          <div>
            <h4 className="font-['Montserrat',sans-serif] font-semibold text-[14px] text-white mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Plot AI
                </Link>
              </li>
              <li>
                <a href="#features" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#roadmap" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Roadmap
                </a>
              </li>
              <li>
                <a href="#integrations" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Integrations
                </a>
              </li>
              <li>
                <a href="#pricing" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Knowledge Hub Column */}
          <div>
            <h4 className="font-['Montserrat',sans-serif] font-semibold text-[14px] text-white mb-4">
              Knowledge Hub
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#case-studies" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#best-practices" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Best Practices
                </a>
              </li>
              <li>
                <a href="#help-center" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#whitepapers" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Whitepapers
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-['Montserrat',sans-serif] font-semibold text-[14px] text-white mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/developers" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Developer Platform
                </Link>
              </li>
              <li>
                <a href="#changelog" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Changelog
                </a>
              </li>
              <li>
                <a href="#blog" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#api-docs" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  API Docs
                </a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-['Montserrat',sans-serif] font-semibold text-[14px] text-white mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#careers" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#partners" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Partners
                </a>
              </li>
              <li>
                <a href="#contact" className="font-['Inter',sans-serif] text-[14px] text-white/60 hover:text-[#3EE6B0] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex items-center justify-between">
          <p className="font-['Inter',sans-serif] text-[12px] text-white/50">
            © 2026 PlotSync AI. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#instagram" className="text-white/50 hover:text-[#3EE6B0] transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#linkedin" className="text-white/50 hover:text-[#3EE6B0] transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#twitter" className="text-white/50 hover:text-[#3EE6B0] transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-6">
            <a href="#privacy" className="font-['Inter',sans-serif] text-[12px] text-white/50 hover:text-[#3EE6B0] transition-colors">
              Privacy
            </a>
            <a href="#terms" className="font-['Inter',sans-serif] text-[12px] text-white/50 hover:text-[#3EE6B0] transition-colors">
              Terms
            </a>
            <a href="#security" className="font-['Inter',sans-serif] text-[12px] text-white/50 hover:text-[#3EE6B0] transition-colors">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}