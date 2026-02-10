import { Link } from 'react-router';

export function Home2Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B1F2A] border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-12 py-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <h1 className="font-['Montserrat',sans-serif] font-bold text-[18px]">
            <span className="text-white">PlotSync</span>
            <span className="text-[#3EE6B0]"> AI</span>
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <Link to="/" className="font-['Inter',sans-serif] text-white/80 hover:text-white text-[14px] transition-colors">
            Home
          </Link>
          <a href="#features" className="font-['Inter',sans-serif] text-white/80 hover:text-white text-[14px] transition-colors">
            Features
          </a>
          <a href="#knowledge" className="font-['Inter',sans-serif] text-white/80 hover:text-white text-[14px] transition-colors">
            Knowledge Hub
          </a>
          <Link to="/developers" className="font-['Inter',sans-serif] text-white/80 hover:text-white text-[14px] transition-colors">
            Developers
          </Link>
          <a href="#learn" className="font-['Inter',sans-serif] text-white/80 hover:text-white text-[14px] transition-colors">
            Learn
          </a>
        </div>

        {/* CTA Button */}
        <button className="px-6 py-2.5 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-['Montserrat',sans-serif] font-semibold text-[14px] hover:bg-[#35D19F] transition-colors">
          Get Started
        </button>
      </div>
    </nav>
  );
}
