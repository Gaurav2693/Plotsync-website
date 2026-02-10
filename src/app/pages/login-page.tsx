import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  ArrowLeft,
  Eye,
  EyeOff,
  User,
  Building2,
  Phone,
  CheckCircle
} from 'lucide-react';
import { Link } from 'react-router';
import { AnimatedBackground } from '../components/animated-background';
import { GlobalNavbar } from '../components/global-navbar';

export function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setIsSubmitting(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const payload = isLogin
        ? { email, password }
        : { name, email, password, company, phone };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Request failed');
        return;
      }

      if (data.token) {
        localStorage.setItem('plotsync_token', data.token);
      }

      setMessage(isLogin ? 'Login successful.' : 'Registration successful. You can now sign in.');
      if (!isLogin) {
        setIsLogin(true);
      }
    } catch {
      setError('Could not connect to backend. Make sure the API is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const useCases = [
    {
      title: 'For Real Estate Developers',
      description: 'Manage your entire plotted development portfolio with intelligent maps, inventory tracking, and sales analytics.',
      icon: <Building2 className="w-6 h-6" />,
      color: '#00B4D8'
    },
    {
      title: 'For Sales Managers',
      description: 'Monitor field team performance, verify site visits, and track conversion funnels in real-time.',
      icon: <User className="w-6 h-6" />,
      color: '#3EE6B0'
    },
    {
      title: 'For Field Agents',
      description: 'Access live plot availability, document verified visits, and close deals faster with mobile-first workflows.',
      icon: <CheckCircle className="w-6 h-6" />,
      color: '#FFB703'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B1F2A] relative overflow-hidden">
      {/* Global Navbar */}
      <GlobalNavbar />
      
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
        {/* Main Container */}
        <div className="max-w-6xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12"
          >
            {/* Left Side - Use Cases */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <div className="mb-8">
                <h1 
                  className="text-4xl md:text-5xl mb-4 text-white"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 'bold' }}
                >
                  PlotSync <span className="text-[#3EE6B0]">AI</span>
                </h1>
                <p className="text-xl text-white/70 leading-relaxed">
                  Transform your plot development management with spatial intelligence and verified workflows.
                </p>
              </div>

              {/* Use Cases */}
              <div className="space-y-6">
                <h2 
                  className="text-2xl text-white mb-6"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 'bold' }}
                >
                  Who Uses PlotSync AI?
                </h2>
                
                {useCases.map((useCase, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${useCase.color}20` }}
                    >
                      <div style={{ color: useCase.color }}>
                        {useCase.icon}
                      </div>
                    </div>
                    <div>
                      <h3 
                        className="text-lg text-white mb-1"
                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: '600' }}
                      >
                        {useCase.title}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed">
                        {useCase.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-8 pt-8 border-t border-white/10"
              >
                <div className="flex flex-wrap gap-6 text-white/50 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#3EE6B0]" />
                    <span>256-bit Encryption</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#3EE6B0]" />
                    <span>GDPR Compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#3EE6B0]" />
                    <span>SOC 2 Certified</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Login/Register Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#0B1F2A]/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 lg:p-10"
            >
              {/* Toggle Tabs */}
              <div className="flex gap-2 mb-8 bg-white/5 p-1 rounded-lg">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isLogin 
                      ? 'bg-[#3EE6B0] text-[#0B1F2A]' 
                      : 'text-white/60 hover:text-white'
                  }`}
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Login
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all duration-300 ${
                    !isLogin 
                      ? 'bg-[#3EE6B0] text-[#0B1F2A]' 
                      : 'text-white/60 hover:text-white'
                  }`}
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Register
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Register-only fields */}
                {!isLogin && (
                  <>
                    <div>
                      <label className="block text-white/80 mb-2 text-sm font-medium">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-white/40 focus:border-[#3EE6B0] focus:outline-none focus:ring-2 focus:ring-[#3EE6B0]/20 transition-all duration-300"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/80 mb-2 text-sm font-medium">
                        Company Name
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Your Company"
                          className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-white/40 focus:border-[#3EE6B0] focus:outline-none focus:ring-2 focus:ring-[#3EE6B0]/20 transition-all duration-300"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/80 mb-2 text-sm font-medium">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-white/40 focus:border-[#3EE6B0] focus:outline-none focus:ring-2 focus:ring-[#3EE6B0]/20 transition-all duration-300"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* Email */}
                <div>
                  <label className="block text-white/80 mb-2 text-sm font-medium">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-white/40 focus:border-[#3EE6B0] focus:outline-none focus:ring-2 focus:ring-[#3EE6B0]/20 transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-white/80 mb-2 text-sm font-medium">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-12 py-3 text-white placeholder-white/40 focus:border-[#3EE6B0] focus:outline-none focus:ring-2 focus:ring-[#3EE6B0]/20 transition-all duration-300"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Forgot Password (Login only) */}
                {isLogin && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="text-[#00B4D8] hover:text-[#3EE6B0] text-sm transition-colors"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                {/* Terms (Register only) */}
                {!isLogin && (
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="terms"
                      className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5 text-[#3EE6B0] focus:ring-[#3EE6B0]"
                      required
                    />
                    <label htmlFor="terms" className="text-white/60 text-sm">
                      I agree to the <a href="#" className="text-[#00B4D8] hover:text-[#3EE6B0]">Terms of Service</a> and <a href="#" className="text-[#00B4D8] hover:text-[#3EE6B0]">Privacy Policy</a>
                    </label>
                  </div>
                )}

                {/* Submit Button */}
                {error && (
                  <div className="rounded-lg border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                    {error}
                  </div>
                )}
                {message && (
                  <div className="rounded-lg border border-green-400/20 bg-green-500/10 px-4 py-3 text-sm text-green-200">
                    {message}
                  </div>
                )}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-semibold hover:bg-[#35D19F] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#3EE6B0]/20"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  <span>{isSubmitting ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-[#0B1F2A] text-white/40">Or continue with</span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="py-3 bg-white/5 border border-white/10 rounded-lg text-white/80 hover:bg-white/10 hover:border-white/20 transition-all duration-300 font-medium"
                  >
                    Google
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="py-3 bg-white/5 border border-white/10 rounded-lg text-white/80 hover:bg-white/10 hover:border-white/20 transition-all duration-300 font-medium"
                  >
                    Microsoft
                  </motion.button>
                </div>
              </form>

              {/* Bottom Text */}
              <p className="text-center text-white/50 text-sm mt-6">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-[#00B4D8] hover:text-[#3EE6B0] font-medium transition-colors"
                >
                  {isLogin ? 'Register now' : 'Sign in'}
                </button>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
