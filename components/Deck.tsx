import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SLIDES } from '../constants';
import { SlideRenderer } from './SlideRenderer';
import { Button } from './ui/Button';

export const Deck: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = SLIDES.length;

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  }, [currentIndex]);

  const nextSlide = useCallback(() => {
    if (currentIndex < totalSlides - 1) {
      goToSlide(currentIndex + 1);
    }
  }, [currentIndex, totalSlides, goToSlide]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  }, [currentIndex, goToSlide]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '105%' : '-105%',
      opacity: 0,
      scale: 0.96, // Reduced scaling for performance
      filter: 'blur(4px)', // Reduced blur for performance
      zIndex: 0,
      willChange: 'transform, opacity, filter'
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      willChange: 'transform, opacity, filter'
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '105%' : '-105%',
      opacity: 0,
      scale: 0.96,
      filter: 'blur(4px)',
      willChange: 'transform, opacity, filter'
    })
  };

  const progress = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <div className="relative w-full h-screen bg-[#F9FAFB] text-gray-900 overflow-hidden flex flex-col font-sans selection:bg-orange-200 selection:text-orange-900">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 w-full px-4 md:px-12 py-4 md:py-6 flex justify-between items-center z-50 pointer-events-none">
        <div className="flex items-center gap-3 md:gap-4 pointer-events-auto group cursor-pointer" onClick={() => goToSlide(0)}>
           {/* Logo Mark */}
           <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-900 rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl shadow-gray-200 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
             <span className="text-white font-bold text-xl md:text-2xl font-mono">D</span>
           </div>
           <div className="flex flex-col">
             <span className="font-bold text-lg md:text-xl tracking-tight leading-none text-gray-900 group-hover:text-orange-600 transition-colors">Devartha Studio</span>
             <span className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-semibold mt-0.5 md:mt-1">Pitch Deck</span>
           </div>
        </div>
        
        <div className="pointer-events-auto flex items-center gap-2">
           <Button variant="icon" onClick={toggleFullscreen} className="hover:rotate-90 transition-transform duration-300 w-9 h-9 md:w-10 md:h-10">
             {isFullscreen ? <X size={18} /> : <Maximize2 size={18} />}
           </Button>
        </div>
      </div>

      {/* Main Slide Area */}
      <div className="flex-1 relative overflow-hidden bg-[#F9FAFB]">
        {/* Background Decor - Optimized: Removed blur animation loop, reduced blur radius for mobile */}
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-orange-100/40 rounded-full blur-[60px] md:blur-[100px] pointer-events-none transform-gpu" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-violet-100/40 rounded-full blur-[60px] md:blur-[100px] pointer-events-none transform-gpu" />

        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 280, damping: 28 }, // Slightly looser for smoother feel
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 },
              filter: { duration: 0.3 }
            }}
            // Adjusted padding for mobile to allow content to be closer to edges
            className="absolute w-full h-full flex items-center justify-center p-0 md:p-8 lg:p-16"
          >
            <SlideRenderer slide={SLIDES[currentIndex]} index={currentIndex} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="h-20 md:h-28 px-4 md:px-12 flex items-center justify-between z-50 pointer-events-none bg-gradient-to-t from-[#F9FAFB] to-transparent md:bg-none pb-2 md:pb-0">
        
        {/* Progress */}
        <div className="pointer-events-auto flex items-center gap-3 md:gap-4 w-36 md:w-64 bg-white/80 backdrop-blur-xl p-1.5 md:p-2 pl-3 md:pl-4 pr-1.5 md:pr-2 rounded-full border border-gray-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
           <span className="font-mono text-xs md:text-sm font-bold text-gray-400 w-5 md:w-6">
             {String(currentIndex + 1).padStart(2, '0')}
           </span>
           <div className="h-1 md:h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden relative">
             <motion.div 
               className="h-full bg-gray-900 rounded-full relative"
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               transition={{ type: 'spring', stiffness: 50, damping: 15 }}
             >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full shadow-[0_0_8px_2px_rgba(0,0,0,0.3)]" />
             </motion.div>
           </div>
        </div>

        {/* Controls */}
        <div className="pointer-events-auto flex items-center gap-3 md:gap-4">
          <Button 
            variant="secondary" 
            onClick={prevSlide} 
            disabled={currentIndex === 0} 
            className="shadow-lg shadow-gray-200/50 border-0 w-10 h-10 md:w-14 md:h-14 !p-0 flex items-center justify-center disabled:opacity-30 disabled:hover:bg-white"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6" />
          </Button>
          <Button 
            variant="primary" 
            onClick={nextSlide} 
            disabled={currentIndex === totalSlides - 1} 
            className="shadow-xl shadow-gray-900/20 h-10 md:h-14 px-4 md:px-8 text-sm md:text-lg group disabled:opacity-50 disabled:hover:transform-none"
          >
            <span className="hidden sm:inline mr-2 group-hover:mr-3 transition-all">Next</span>
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform md:w-6 md:h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
};