export function Home2Newsletter() {
  return (
    <section className="bg-[#0B1F2A] py-20 px-12">
      <div className="max-w-[1024px] mx-auto">
        <div className="flex flex-col items-center gap-6">
          {/* Heading */}
          <h3 className="font-['Montserrat',sans-serif] font-medium text-[28px] leading-[36px] text-white text-center">
            Stay Updated with PlotSync AI
          </h3>

          {/* Subtext */}
          <p className="font-['Inter',sans-serif] font-normal text-[16px] leading-[26px] text-white/70 text-center max-w-[600px]">
            Get weekly insights into our product development, industry trends, and early access to new features.
          </p>

          {/* Newsletter Form */}
          <div className="flex gap-3 w-full max-w-[500px]">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-['Inter',sans-serif] text-[14px] focus:outline-none focus:border-[#3EE6B0] transition-colors"
            />
            <button className="px-6 py-3 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-['Montserrat',sans-serif] font-semibold text-[14px] hover:bg-[#35D19F] transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>

          {/* Privacy Note */}
          <p className="font-['Inter',sans-serif] font-normal text-[12px] leading-[18px] text-white/50 text-center">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
