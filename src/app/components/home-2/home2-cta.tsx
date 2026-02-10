import { Button } from './ui-library';

export function Home2CTA() {
  return (
    <section className="bg-white py-20 px-12">
      <div className="max-w-[1024px] mx-auto">
        <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-12 shadow-sm">
          <div className="flex flex-col items-center gap-8">
            {/* Heading */}
            <h2 className="font-['Montserrat',sans-serif] font-medium text-[32px] leading-[40px] text-[#0B1F2A] text-center max-w-[700px]">
              Our commitment: Build with developers, learn with customers, ship with precision.
            </h2>

            {/* Description */}
            <p className="font-['Inter',sans-serif] font-normal text-[16px] leading-[26px] text-[#6B7C85] text-center max-w-[650px]">
              PlotSync isn't just software — it's a constantly evolving intelligence layer. We're not selling you a finished product; we're inviting you to be part of the journey as we redefine how plot sales actually work.
            </p>

            {/* CTA Button */}
            <Button variant="primary" size="large">
              Join Our Community
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
