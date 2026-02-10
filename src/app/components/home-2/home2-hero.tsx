export function Home2Hero() {
  return (
    <section className="relative bg-[#0B1F2A] pt-32 pb-20 px-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <h1 className="font-['Montserrat',sans-serif] font-bold text-[56px] leading-[64px] text-white uppercase tracking-tight">
                Work<br />
                Smarter,<br />
                Faster
              </h1>

              <p className="font-['Inter',sans-serif] font-normal text-[18px] leading-[29.25px] text-[#6B7C85] max-w-md">
                Managing plot sales shouldn't be chaotic. Get verified site visits, CRM intelligence, and map-driven sales workflows — unified in one platform.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button className="px-8 py-4 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-['Montserrat',sans-serif] font-semibold text-[16px] hover:bg-[#35D19F] transition-colors shadow-lg">
                Book a Demo
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-[#3EE6B0] text-[#3EE6B0] rounded-lg font-['Montserrat',sans-serif] font-semibold text-[16px] hover:bg-[#3EE6B0]/10 transition-colors">
                Watch Overview
              </button>
            </div>
          </div>

          {/* Right Column - Illustration */}
          <div className="relative h-[566px] flex items-center justify-center">
            {/* Organic Blob Background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="684" height="560" viewBox="0 0 684 560" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path
                  d="M102.5 93.5C53.5 138.5 12.5 213.5 10.5 290.5C8.5 367.5 55.5 442.5 124.5 487.5C193.5 532.5 285.5 547.5 362.5 526.5C439.5 505.5 501.5 448.5 552.5 384.5C603.5 320.5 643.5 249.5 653.5 174.5C663.5 99.5 643.5 20.5 588.5 5.5C533.5 -9.5 443.5 38.5 363.5 58.5C283.5 78.5 213.5 70.5 163.5 68.5C113.5 66.5 151.5 48.5 102.5 93.5Z"
                  fill="white"
                  stroke="#3EE6B0"
                  strokeWidth="10"
                />
              </svg>
            </div>

            {/* House Illustration */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <div className="w-[400px] h-[450px]">
                <div className="relative w-full h-full">
                  {/* House structure */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] h-[320px]">
                    {/* Main building */}
                    <div className="absolute bottom-0 w-full h-[280px] bg-[#86A2AD] rounded-t-lg border-[6px] border-[#2A2E3E]">
                      {/* Windows - Top row */}
                      <div className="absolute top-[30px] left-0 right-0 flex justify-center">
                        <div className="grid grid-cols-4 gap-[36px]">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-[40px] h-[30px] bg-[#2A2E3E]" />
                          ))}
                        </div>
                      </div>

                      {/* Windows - Middle row */}
                      <div className="absolute top-[90px] left-0 right-0 flex justify-center">
                        <div className="grid grid-cols-4 gap-[36px]">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-[40px] h-[30px] bg-[#2A2E3E]" />
                          ))}
                        </div>
                      </div>

                      {/* Bottom floor */}
                      <div className="absolute bottom-0 w-full h-[100px] bg-[#9B9478]">
                        {/* Door */}
                        <div className="absolute left-1/2 -translate-x-1/2 w-[50px] h-[80px] bg-[#9D6718] top-[10px] rounded-t-lg" />

                        {/* Windows on either side */}
                        <div className="absolute left-[40px] top-[20px] w-[45px] h-[60px] bg-white" />
                        <div className="absolute right-[40px] top-[20px] w-[45px] h-[60px] bg-white" />
                      </div>
                    </div>

                    {/* Roof */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[80px]">
                      <div className="absolute inset-0" style={{
                        clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                        background: '#9D6718'
                      }} />
                    </div>

                    {/* Door number */}
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-[30px] w-[20px] h-[25px] bg-[#243B6B] rounded" />
                  </div>

                  {/* Trees/Plants */}
                  <div className="absolute bottom-0 left-[10px] w-[60px] h-[120px]">
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[8px] h-[40px] bg-[#583945]" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60px] h-[60px] rounded-full bg-[#3EE6B0]" />
                  </div>

                  <div className="absolute bottom-0 right-[10px] w-[60px] h-[100px]">
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[8px] h-[30px] bg-[#49303A]" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60px] h-[50px] rounded-full bg-[#3EE6B0]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
