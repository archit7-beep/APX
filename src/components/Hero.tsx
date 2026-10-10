import Carousel from "./Carousel";
import { ArrowRight, Percent } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between z-10 flex-grow">
      
      {/* Left Content */}
      <div className="w-full lg:w-1/2 flex flex-col items-start gap-8 mt-12 lg:mt-0">
        
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <Badge color="bg-green-500" text="CERTIFIED PREMIUM" />
          <Badge color="bg-brand-orange" text="SMALL-BATCH" />
          <Badge color="bg-black" text="BUILT IN PUNE, INDIA" />
        </div>

        {/* Headlines */}
        <div className="flex flex-col">
          <h1 className="font-bebas text-brand-orange text-6xl md:text-8xl tracking-wide leading-[0.8] drop-shadow-sm transform -rotate-2">
            IT'S THE END...
          </h1>
          <h2 className="font-inter font-black text-black text-6xl md:text-8xl tracking-tight leading-[0.9] mt-2">
            OF BAD TECH.
          </h2>
        </div>

        {/* Description */}
        <p className="font-dm-mono text-sm md:text-base text-gray-700 leading-relaxed max-w-md">
          Engineered for the ones who don't follow the herd. We're putting an end to laggy corporate gadgets and pretentious tech culture, with premium, small-batch electronics built with precision, without the ego, the jargon, or the cover-up. It's time to wake up to something better.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mt-4">
          <button className="bg-brand-orange text-white font-inter font-bold uppercase tracking-widest px-8 py-4 border-2 border-black rounded-lg neo-shadow transition-all neo-shadow-hover w-full sm:w-auto">
            SHOP TECH
          </button>
          
          <button className="flex items-center gap-2 font-inter font-bold uppercase tracking-widest text-sm hover:text-brand-orange transition-colors group">
            VISIT OUR STORES 
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Right Content - Carousel */}
      <div className="w-full lg:w-1/2 mt-16 lg:mt-0 relative">
        <Carousel />
      </div>

      {/* Floating Bottom Right Button */}
      <button className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-[#F4F1ED] border-2 border-black rounded-full flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all">
        <Percent size={20} strokeWidth={2.5} />
      </button>

    </section>
  );
}

function Badge({ color, text }: { color: string, text: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/20 bg-transparent">
      <div className={`w-2 h-2 rounded-full ${color}`}></div>
      <span className="font-dm-mono text-[10px] md:text-xs tracking-wider uppercase font-medium">{text}</span>
    </div>
  );
}
