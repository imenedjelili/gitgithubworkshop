export const BranchTimeline = () => {
  return (
    <div className="relative w-full max-w-4xl h-64">
      <svg viewBox="0 0 800 300" className="w-full h-full">
        {/* Main timeline */}
        <line 
          x1="50" y1="150" x2="750" y2="150" 
          stroke="hsl(140, 100%, 60%)" 
          strokeWidth="3"
          className="opacity-60"
        />
        
        {/* Commits on main */}
        {[100, 250, 400, 550, 700].map((x, i) => (
          <circle 
            key={`main-${i}`}
            cx={x} cy="150" r="8" 
            fill="hsl(140, 100%, 60%)"
            className="animate-pulse-glow"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}

        {/* Branch timeline */}
        <path 
          d="M 250 150 Q 300 100, 350 100 L 500 100 Q 550 100, 550 150" 
          stroke="hsl(180, 100%, 50%)" 
          strokeWidth="3"
          fill="none"
          className="opacity-60"
        />

        {/* Commits on branch */}
        {[350, 450].map((x, i) => (
          <circle 
            key={`branch-${i}`}
            cx={x} cy="100" r="8" 
            fill="hsl(180, 100%, 50%)"
            className="animate-pulse-glow"
            style={{ animationDelay: `${(i + 2) * 0.2}s` }}
          />
        ))}

        {/* Glowing effects */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div className="absolute top-4 left-20 font-body text-primary text-sm">main</div>
      <div className="absolute top-16 left-80 font-body text-accent text-sm">feature branch</div>
    </div>
  );
};
