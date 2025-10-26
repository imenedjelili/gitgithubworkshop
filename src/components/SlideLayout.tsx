import { ReactNode } from "react";
import { ParticleField } from "./ParticleField";
import { MysticPortal } from "./MysticPortal";

interface SlideLayoutProps {
  children: ReactNode;
  className?: string;
}

export const SlideLayout = ({ children, className = "" }: SlideLayoutProps) => {
  return (
    <div className={`relative w-full h-screen flex items-center justify-center overflow-hidden ${className}`}>
      <div className="absolute inset-0 gradient-cosmic" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(140,100%,60%,0.05)_0%,_transparent_50%)]" />
      <ParticleField />
      <MysticPortal side="left" />
      <MysticPortal side="right" />
      <div className="relative z-10 w-full h-full flex items-center justify-center px-16 py-12">
        {children}
      </div>
    </div>
  );
};
