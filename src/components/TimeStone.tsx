export const TimeStone = ({ size = "large" }: { size?: "small" | "medium" | "large" }) => {
  const sizeClasses = {
    small: "w-16 h-16",
    medium: "w-32 h-32",
    large: "w-48 h-48",
  };

  return (
    <div className={`relative ${sizeClasses[size]} animate-float`}>
      <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl animate-pulse-glow" />
      <div className="absolute inset-0 rounded-full border-4 border-primary animate-portal" 
           style={{ 
             background: 'radial-gradient(circle, hsl(140, 100%, 60%) 0%, hsl(140, 80%, 40%) 30%, transparent 70%)',
             boxShadow: '0 0 60px hsl(140, 100%, 60% / 0.8), inset 0 0 40px hsl(140, 100%, 60% / 0.4)'
           }} />
      <div className="absolute inset-4 rounded-full border-2 border-primary/60 animate-pulse" />
      
      {/* Inner mystical symbols */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-primary rounded-full opacity-60 animate-portal" 
             style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
      </div>
    </div>
  );
};
