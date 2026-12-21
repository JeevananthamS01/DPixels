
import React from "react";

interface MarqueeProps {
  children: React.ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}

export function Marquee({
  children,
  reverse = false,
  pauseOnHover = false,
  className = "",
}: MarqueeProps) {
  return (
    <div
      className={`flex overflow-hidden ${
        pauseOnHover ? "hover:[&_.marquee-track]:[animation-play-state:paused]" : ""
      } ${className}`}
    >
      <div
        className={`marquee-track flex w-max shrink-0 items-center ${
          reverse ? "marquee-reverse" : ""
        }`}
      >
        <div className="flex shrink-0 items-center">
          {children}
        </div>

        <div
          className="flex shrink-0 items-center"
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
