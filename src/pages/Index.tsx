import { useState, useEffect } from "react";
import { SlideLayout } from "@/components/SlideLayout";
import { slides } from "@/data/slides";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const playSound = (type: 'next' | 'prev' | 'click') => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'next') {
      oscillator.frequency.value = 800;
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    } else if (type === 'prev') {
      oscillator.frequency.value = 600;
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    } else {
      oscillator.frequency.value = 1000;
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
    }
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      playSound('next');
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      playSound('prev');
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {/* Slide Content */}
      <SlideLayout key={currentSlide}>
        {slides[currentSlide].content}
      </SlideLayout>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6">
        <Button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          variant="outline"
          size="icon"
          className="w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm border-2 border-primary/40 hover:border-primary hover:bg-card disabled:opacity-30 disabled:cursor-not-allowed glow-mystical"
        >
          <ChevronLeft className="w-6 h-6 text-primary" />
        </Button>

        {/* Progress Indicator */}
        <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-primary/40 glow-mystical">
          <span className="font-mystical text-primary text-lg">
            {currentSlide + 1} / {slides.length}
          </span>
          <div className="flex gap-1">
            {slides.map((_, idx) => (
              <div
                key={idx}
                onClick={() => {
                  playSound('click');
                  setCurrentSlide(idx);
                }}
                className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                  idx === currentSlide
                    ? "bg-primary w-8 glow-time-stone"
                    : "bg-primary/30 hover:bg-primary/60"
                }`}
              />
            ))}
          </div>
        </div>

        <Button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          variant="outline"
          size="icon"
          className="w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm border-2 border-primary/40 hover:border-primary hover:bg-card disabled:opacity-30 disabled:cursor-not-allowed glow-mystical"
        >
          <ChevronRight className="w-6 h-6 text-primary" />
        </Button>
      </div>

      {/* Slide Number Indicator (Top Right) */}
      <div className="fixed top-8 right-8 z-50 font-mystical text-primary/60 text-sm">
        Slide {currentSlide + 1}
      </div>

      {/* Instructions (Top Left) */}
      <div className="fixed top-8 left-8 z-50 bg-card/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-primary/20">
        <p className="font-body text-xs text-muted-foreground">
          Use <kbd className="px-2 py-1 bg-muted rounded text-primary">←</kbd>{" "}
          <kbd className="px-2 py-1 bg-muted rounded text-primary">→</kbd> or click to navigate
        </p>
      </div>
    </div>
  );
};

export default Index;
