import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLocation, useNavigate, Link } from 'react-router';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  sectionId?: string;
  route?: string;
}

const navItems: NavItem[] = [
  { label: 'Vision', sectionId: 'vision-section', route: '/' },
  { label: 'Features', route: '/features' },
  { label: 'Knowledge hub', route: '/knowledge' },
  { label: 'Platform', route: '/platform' },
  { label: 'Developers', route: '/developers' },
  { label: 'Login', route: '/login' },
];

export function GlobalNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Update activeIndex based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const index = navItems.findIndex(item => {
      if (item.route && currentPath === item.route) return true;
      if (currentPath === '/' && item.sectionId) return true;
      return false;
    });
    if (index !== -1) {
      setActiveIndex(index);
    }
  }, [location.pathname]);

  const handleNavClick = (item: NavItem, index: number) => {
    setActiveIndex(index);
    setMobileMenuOpen(false);
    
    // If it's a route, navigate to it
    if (item.route) {
      navigate(item.route);
      
      // If there's also a section ID and we're navigating to home, scroll to section
      if (item.sectionId && item.route === '/') {
        setTimeout(() => {
          const element = document.getElementById(item.sectionId!);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
      return;
    }
    
    // Otherwise, scroll to section (only works on home)
    if (item.sectionId) {
      // If not on home, navigate there first
      if (location.pathname !== '/') {
        navigate('/');
        // Wait for navigation then scroll
        setTimeout(() => {
          const element = document.getElementById(item.sectionId!);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.getElementById(item.sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0B1F2A]/90 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <h1 
              className="text-xl sm:text-2xl text-white font-bold"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              PlotSync <span className="text-[#3EE6B0]">AI</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 relative">
            {navItems.map((item, index) => {
              const isActive = activeIndex === index;
              const isHovered = hoveredIndex === index;
              
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <button
                    onClick={() => handleNavClick(item, index)}
                    className={`text-[14px] leading-[1.5] transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/70 hover:text-white'
                    }`}
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                  >
                    {item.label}
                  </button>
                  
                  {/* Animated underline */}
                  {(isActive || isHovered) && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-[7px] left-0 right-0 h-[2px] bg-[#3EE6B0] rounded-full"
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      exit={{ opacity: 0, scaleX: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pb-4 border-t border-white/10 pt-4"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item, index) => {
                const isActive = activeIndex === index;
                
                return (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item, index)}
                    className={`text-left px-4 py-2 rounded-lg transition-all duration-300 ${
                      isActive 
                        ? 'bg-[#3EE6B0]/20 text-white border border-[#3EE6B0]/30' 
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}