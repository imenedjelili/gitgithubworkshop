export const MysticPortal = ({ side = "left" }: { side?: "left" | "right" }) => {
  return (
    <div className={`absolute ${side === "left" ? "left-12 top-1/2 -translate-y-1/2" : "right-12 top-1/2 -translate-y-1/2"} pointer-events-none`}>
      {/* Outer rotating ring */}
      <div className="relative w-64 h-64 animate-portal" style={{ animationDuration: '20s' }}>
        <div className="absolute inset-0 rounded-full border-4 border-portal-orange opacity-60"
             style={{ 
               boxShadow: '0 0 40px hsl(var(--portal-orange) / 0.8), inset 0 0 40px hsl(var(--portal-orange) / 0.3)',
             }} />
        
        {/* Geometric patterns */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-portal-orange to-transparent opacity-40"
            style={{ 
              transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* Middle ring - counter rotating */}
      <div className="absolute inset-8 rounded-full border-2 border-portal-glow opacity-50 animate-portal"
           style={{ 
             animationDuration: '15s',
             animationDirection: 'reverse',
             boxShadow: '0 0 30px hsl(var(--portal-orange-glow) / 0.6)',
           }}>
        {/* Runes/symbols */}
        {[0, 60, 120, 180, 240, 300].map((rotation, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-portal-amber rounded-full"
            style={{ 
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-90px)`,
              boxShadow: '0 0 10px hsl(var(--portal-amber))',
            }}
          />
        ))}
      </div>

      {/* Inner ring */}
      <div className="absolute inset-16 rounded-full border border-portal-amber opacity-70 animate-portal"
           style={{ 
             animationDuration: '10s',
             boxShadow: '0 0 20px hsl(var(--portal-amber) / 0.8)',
           }}>
        {/* Inner geometric pattern */}
        {[0, 72, 144, 216, 288].map((rotation, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-12 h-0.5 bg-portal-orange opacity-60"
            style={{ 
              transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* Center glow */}
      <div className="absolute inset-24 rounded-full bg-portal-orange/10 blur-xl" />
      <div className="absolute inset-28 rounded-full bg-portal-glow/20 blur-2xl animate-pulse" />
    </div>
  );
};
