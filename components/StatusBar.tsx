import { MoveRight } from "lucide-react";
import { brand } from "@/lib/brand";

const StatusBar = () => {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#002779] via-[#0042AE] to-[#006BEC] shadow-lg h-12 flex items-center pulse-bar">
      <div className="inline-block whitespace-nowrap custom-marquee text-white font-bold text-md tracking-wider drop-shadow-lg glow-text">
        <span>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="inline-flex items-center gap-2 ">
              Talk to {brand.name} <MoveRight className="inline-block mx-4" />{" "}
              <a href={brand.phoneHref} className="hover:underline">
                {brand.phoneDisplay}
              </a>
               <a href={brand.phoneHref} className="hover:underline">
                {brand.phoneDisplay2}
              </a>
              &nbsp;&nbsp;•&nbsp;&nbsp;
            </span>
          ))}
        </span>
      </div>

      <div className="absolute inset-0 pointer-events-none custom-shimmer" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1 left-1/4 w-1 h-1 bg-white/30 rounded-full animate-ping"
          style={{ animationDelay: "0.5s" }}
        />
        <div
          className="absolute bottom-2 right-1/3 w-1.5 h-1.5 bg-white/20 rounded-full animate-ping"
          style={{ animationDelay: "1.2s" }}
        />
        <div
          className="absolute top-1/2 left-3/4 w-1 h-1 bg-white/25 rounded-full animate-ping"
          style={{ animationDelay: "2s" }}
        />
      </div>
    </div>
  );
};

export default StatusBar;