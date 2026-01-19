import React, { useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip
} from 'recharts';
import { motion } from 'framer-motion';
import { 
  ChevronDown, 
  ArrowUpRight, 
  ArrowRight, 
  Check,
  Layers,
  Target,
  Lightbulb,
  Box,
  LayoutGrid,
  BarChart3,
  Cpu,
  Smartphone,
  Briefcase,
  WifiOff,
  Globe,
  PieChart as PieChartIcon,
  Calendar
} from 'lucide-react';
import { SlideContent, SlideType } from '../types';

// --- Configuration & Helpers ---

const COLORS = [
  { 
    bg: 'bg-orange-500', 
    text: 'text-orange-900', 
    light: 'bg-orange-100', 
    border: 'border-orange-200', 
    icon: 'text-orange-600', 
    ring: 'ring-orange-100',
    hoverBorder: 'group-hover:border-orange-300',
    hoverShadow: 'group-hover:shadow-orange-500/10'
  },
  { 
    bg: 'bg-violet-600', 
    text: 'text-violet-900', 
    light: 'bg-violet-100', 
    border: 'border-violet-200', 
    icon: 'text-violet-600', 
    ring: 'ring-violet-100',
    hoverBorder: 'group-hover:border-violet-300',
    hoverShadow: 'group-hover:shadow-violet-600/10'
  },
  { 
    bg: 'bg-lime-400', 
    text: 'text-lime-900', 
    light: 'bg-lime-100', 
    border: 'border-lime-200', 
    icon: 'text-lime-700', 
    ring: 'ring-lime-100',
    hoverBorder: 'group-hover:border-lime-300',
    hoverShadow: 'group-hover:shadow-lime-400/10'
  },
  { 
    bg: 'bg-sky-500', 
    text: 'text-sky-900', 
    light: 'bg-sky-100', 
    border: 'border-sky-200', 
    icon: 'text-sky-600', 
    ring: 'ring-sky-100',
    hoverBorder: 'group-hover:border-sky-300',
    hoverShadow: 'group-hover:shadow-sky-500/10'
  },
];

const getVisualForSlide = (id: string, index: number) => {
  const visualMap: Record<string, any> = {
    '01-opening': Layers,
    '02-problem': WifiOff,
    '03-solution': Smartphone,
    '04-segments': Target,
    '05-market': BarChart3,
    '06-roadmap': Calendar,
    '07-tech': Cpu,
    '08-funds': PieChartIcon,
    '09-impact': Globe,
    '10-closing': Check,
    '11-qa': Lightbulb
  };

  const Icon = visualMap[id] || Box;
  const color = COLORS[index % COLORS.length];
  return { Icon, color };
};

// --- Animation Hook ---

const useSlideAnimation = (ref: React.RefObject<HTMLDivElement>) => {
  useLayoutEffect(() => {
    if (!ref.current) return;
    
    // Kill existing tweens to prevent conflicts
    gsap.killTweensOf(ref.current.querySelectorAll("*"));

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ 
        defaults: { ease: "power4.out" }
      });

      // 1. Titles
      if (ref.current?.querySelectorAll(".animate-title").length) {
        tl.fromTo(".animate-title", 
          { y: 60, opacity: 0, skewY: 2.5 },
          { 
            y: 0, 
            opacity: 1, 
            skewY: 0, 
            duration: 1.2, 
            stagger: 0.1,
            force3D: true 
          }
        );
      }

      // 2. Body Content
      if (ref.current?.querySelectorAll(".animate-content").length) {
        tl.fromTo(".animate-content", 
          { y: 30, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1, 
            stagger: 0.05,
            ease: "power2.out",
            force3D: true
          }, 
          "<0.4"
        );
      }

      // 3. Visuals
      if (ref.current?.querySelectorAll(".animate-visual").length) {
        tl.fromTo(".animate-visual", 
          { scale: 0.92, opacity: 0, y: 20 },
          { 
            scale: 1, 
            opacity: 1, 
            y: 0,
            duration: 1.4, 
            ease: "expo.out",
            stagger: 0.1,
            clearProps: "transform",
            force3D: true
          },
          "<0.2"
        );
      }

      // 4. List Items
      if (ref.current?.querySelectorAll(".animate-item").length) {
        tl.fromTo(".animate-item", 
          { x: -20, opacity: 0 },
          { 
            x: 0, 
            opacity: 1, 
            duration: 0.8, 
            stagger: 0.06,
            ease: "back.out(1.2)",
            force3D: true
          },
          "<0.5"
        );
      }

    }, ref);

    return () => ctx.revert();
  }, [ref]);
};

// --- Visual Components ---

const TagPill = ({ text, colorIndex = 0 }: { text: string, colorIndex?: number }) => {
  const color = COLORS[colorIndex % COLORS.length];
  return (
    <div className={`inline-flex items-center px-3 py-1 md:px-4 md:py-1.5 rounded-full ${color.light} ${color.icon} mb-3 md:mb-4 border ${color.border} shadow-sm hover:shadow-md transition-shadow cursor-default`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-2 animate-pulse"></span>
      <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">{text}</span>
    </div>
  );
};

const AbstractVisual = ({ icon: Icon, colorIndex = 0 }: { icon?: any, colorIndex?: number }) => {
  const theme = COLORS[colorIndex % COLORS.length];
  const ActualIcon = Icon || Box;
  
  return (
    <div className={`w-full h-full min-h-[250px] md:min-h-[400px] rounded-[2rem] md:rounded-[2.5rem] ${theme.light} flex items-center justify-center relative overflow-hidden shadow-inner animate-visual group will-change-transform`}>
      <div className={`absolute top-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full ${theme.bg} opacity-10 blur-3xl group-hover:scale-110 transition-transform duration-[2000ms] will-change-transform`} />
      <div className={`absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full ${theme.bg} opacity-10 blur-3xl group-hover:scale-110 transition-transform duration-[2000ms] delay-100 will-change-transform`} />
      
      <div className="relative z-10 p-8 md:p-12 bg-white rounded-2xl md:rounded-[2rem] shadow-xl shadow-gray-200/50 flex flex-col items-center justify-center gap-4 md:gap-6 transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 border border-white/60 will-change-transform">
        <ActualIcon className={`${theme.icon} w-10 h-10 md:w-16 md:h-16`} strokeWidth={1.5} />
      </div>
    </div>
  );
};

interface SlideRendererProps {
  slide: SlideContent;
  index: number;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const visual = getVisualForSlide(slide.id, index);
  
  // Initialize Animations
  useSlideAnimation(containerRef);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (!containerRef.current) return;

    // We initialize Lenis on the containerRef which has overflow-y-auto
    const lenis = new Lenis({
      wrapper: containerRef.current,
      content: containerRef.current.firstElementChild as HTMLElement, // The inner content wrapper
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential Out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    // RAF loop
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [slide]); // Re-init on slide change to reset scroll

  // --- Slide Layouts ---

  const TitleSlide = () => (
    <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-20">
      <div className="flex-1 flex flex-col gap-4 md:gap-6 z-10 w-full">
        <div className="animate-title flex flex-wrap gap-2 md:gap-3 origin-left">
          <TagPill text="Pitch Deck" colorIndex={0} />
          <TagPill text="2025" colorIndex={3} />
        </div>
        <h1 className="animate-title text-5xl md:text-8xl lg:text-9xl font-bold text-gray-900 leading-[0.9] tracking-tighter origin-left select-none">
          DEVARTHA<br />
          <span className="text-orange-500">STUDIO.</span>
        </h1>
        <p className="animate-content text-xl md:text-3xl text-gray-500 max-w-2xl font-normal leading-relaxed mt-2 md:mt-4">
          {slide.subtitle}
        </p>
      </div>
      
      <div className="flex-1 w-full relative h-[250px] md:h-[350px] lg:h-[500px]">
          <div className="absolute inset-0 rounded-2xl md:rounded-[3rem] bg-gray-900 overflow-hidden animate-visual shadow-2xl flex items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black transition-transform duration-[3s] group-hover:scale-110 will-change-transform" />
              <Layers className="text-white/10 rotate-12 relative z-10 transition-transform duration-700 group-hover:rotate-[20deg] w-24 h-24 md:w-44 md:h-44 will-change-transform" strokeWidth={0.5} />
              <span className="absolute text-[6rem] md:text-[12rem] font-bold text-white opacity-5 z-0 select-none">DS</span>
          </div>
      </div>
    </div>
  );

  const BulletLeftImgRight = () => (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
      <div className="flex flex-col gap-4 md:gap-8 order-2 lg:order-1">
        <div className="animate-title origin-left">
          <TagPill text={slide.subtitle || "Overview"} colorIndex={index} />
        </div>
        <h2 className="animate-title text-4xl md:text-7xl font-bold text-gray-900 leading-[0.95] tracking-tight origin-left">
          {slide.title}
        </h2>
        <p className="animate-content text-lg md:text-2xl text-gray-500 leading-relaxed font-light">
          {slide.description}
        </p>
        <div className="space-y-3 md:space-y-4 mt-2 md:mt-4">
          {slide.bullets?.map((bullet, idx) => (
            <div key={idx} className="animate-item flex items-start gap-3 md:gap-5 p-3 md:p-4 rounded-xl md:rounded-2xl hover:bg-white hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-300 border border-transparent hover:border-gray-100 hover:scale-[1.01] cursor-default group will-change-transform">
              <div className={`mt-1 md:mt-1.5 w-6 h-6 md:w-8 md:h-8 rounded-full ${COLORS[(index + idx) % 4].light} flex items-center justify-center shrink-0 transition-transform group-hover:scale-110`}>
                <Check size={14} className={`${COLORS[(index + idx) % 4].icon} md:w-4 md:h-4`} strokeWidth={3} />
              </div>
              <span className="text-base md:text-xl text-gray-700 font-medium leading-snug group-hover:text-gray-900 transition-colors">{bullet}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full order-1 lg:order-2 h-full">
         <AbstractVisual icon={visual.Icon} colorIndex={index} />
      </div>
    </div>
  );

  const BulletRightImgLeft = () => (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
       <div className="w-full h-full">
         <AbstractVisual icon={visual.Icon} colorIndex={index} />
      </div>
      <div className="flex flex-col gap-4 md:gap-8">
        <div className="animate-title origin-left">
          <TagPill text={slide.subtitle || "Key Points"} colorIndex={index} />
        </div>
        <h2 className="animate-title text-4xl md:text-7xl font-bold text-gray-900 leading-[0.95] tracking-tight origin-left">
          {slide.title}
        </h2>
        
        <div className="grid grid-cols-1 gap-3 md:gap-5 mt-2 md:mt-4">
          {slide.bullets?.map((bullet, idx) => (
            <div key={idx} className="animate-item bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 md:gap-6 hover:shadow-xl hover:shadow-gray-200/40 transition-all duration-300 hover:scale-[1.01] hover:-translate-y-1 cursor-default group will-change-transform">
               <div className={`p-2 md:p-3 rounded-xl md:rounded-2xl ${COLORS[(index + idx) % 4].light} transition-colors`}>
                   <ArrowRight size={20} className={`${COLORS[(index + idx) % 4].icon} md:w-6 md:h-6`} />
               </div>
               <span className="text-base md:text-xl text-gray-800 font-medium group-hover:text-black transition-colors">{bullet}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const GridCards = () => (
    <div className="w-full max-w-7xl mx-auto flex flex-col justify-center">
      <div className="mb-8 md:mb-12 max-w-5xl">
        <div className="animate-title origin-left">
           <TagPill text={slide.subtitle || "Features"} colorIndex={index} />
        </div>
        <h2 className="animate-title text-4xl md:text-7xl font-bold text-gray-900 mb-2 md:mb-4 tracking-tight leading-[0.95] origin-left">{slide.title}</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        {slide.cards?.map((card, idx) => {
          const theme = COLORS[(index + idx) % COLORS.length];
          const CardIcon = idx === 0 ? Target : idx === 1 ? Smartphone : idx === 2 ? Cpu : Briefcase;
          
          return (
            <div 
              key={idx} 
              className={`animate-visual relative group p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] bg-white border-2 border-gray-100 ${theme.hoverBorder} transition-all duration-300 hover:shadow-2xl ${theme.hoverShadow} hover:-translate-y-2 will-change-transform`}
            >
               <div className="flex justify-between items-start mb-4 md:mb-6">
                   <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl ${theme.light} ${theme.icon} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                       {card.icon || <CardIcon size={24} className="md:w-7 md:h-7" />}
                   </div>
                   <ArrowUpRight size={24} className="text-gray-300 opacity-50 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gray-400 group-hover:opacity-100 md:w-7 md:h-7" />
               </div>
               <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">{card.title}</h3>
               <p className="text-base md:text-lg text-gray-500 leading-relaxed font-normal group-hover:text-gray-600 transition-colors">
                   {card.content}
               </p>
            </div>
          );
        })}
      </div>
    </div>
  );

  const BigNumber = () => (
    <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center py-6 md:py-12">
      <div className="animate-title">
          <TagPill text={slide.subtitle || "Impact"} colorIndex={index} />
      </div>
      
      <div className="animate-visual relative w-full my-4 md:my-8 group cursor-default">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-orange-100 via-violet-100 to-lime-100 rounded-full blur-[60px] md:blur-[100px] opacity-70 group-hover:opacity-90 transition-opacity duration-700" />
         <h2 className="relative z-10 text-7xl md:text-[12rem] font-bold text-gray-900 leading-none tracking-tighter mix-blend-multiply transition-transform duration-700 group-hover:scale-105 will-change-transform">
             {slide.stat?.value}
         </h2>
      </div>
      
      <div className="animate-content max-w-4xl">
         <h3 className="text-2xl md:text-5xl font-medium text-gray-900 mb-3 md:mb-6 tracking-tight">
             {slide.stat?.label}
         </h3>
         <p className="text-lg md:text-2xl text-gray-500 font-light leading-relaxed">
             {slide.description}
         </p>
      </div>
    </div>
  );

  const CenteredText = () => (
    <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
       <div className="animate-visual w-16 h-16 md:w-24 md:h-24 mb-6 md:mb-10 rounded-2xl md:rounded-3xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30 rotate-3 transition-transform duration-500 hover:rotate-12 hover:scale-110 will-change-transform">
            <LayoutGrid size={32} className="text-white md:w-12 md:h-12" />
       </div>
       <h2 className="animate-title text-4xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 md:mb-10 tracking-tight leading-[0.9] origin-center">
           {slide.title}
       </h2>
       <div className="animate-content bg-white p-6 md:p-14 rounded-3xl md:rounded-[3rem] shadow-xl shadow-gray-100/50 border border-gray-100 max-w-4xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 will-change-transform">
           <p className="text-lg md:text-3xl text-gray-700 leading-relaxed font-medium">
               {slide.description}
           </p>
       </div>
    </div>
  );

  const ChartPie = () => (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
       <div className="flex flex-col gap-4 md:gap-8">
           <div className="animate-title origin-left">
               <TagPill text={slide.subtitle || "Analysis"} colorIndex={index} />
           </div>
           <h2 className="animate-title text-4xl md:text-7xl font-bold text-gray-900 leading-[0.95] origin-left">
               {slide.title}
           </h2>
           <p className="animate-content text-lg md:text-xl text-gray-500 leading-relaxed">
               {slide.description}
           </p>
           <div className="animate-content space-y-2 md:space-y-3">
               {slide.chartData?.map((entry, idx) => (
                   <div key={idx} className="flex items-center justify-between p-3 md:p-4 bg-white rounded-xl md:rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all cursor-default will-change-transform">
                       <div className="flex items-center gap-3 md:gap-4">
                           <div className="w-4 h-4 md:w-5 md:h-5 rounded-full ring-2 ring-gray-50" style={{ backgroundColor: entry.color }} />
                           <span className="text-base md:text-lg font-bold text-gray-700">{entry.name}</span>
                       </div>
                       <span className="font-mono text-base md:text-lg font-bold text-gray-900">{entry.value}%</span>
                   </div>
               ))}
           </div>
       </div>
       
       <div className="animate-visual h-[300px] md:h-[500px] w-full bg-white rounded-3xl md:rounded-[2.5rem] shadow-2xl p-4 md:p-6 relative flex items-center justify-center border border-gray-100 hover:shadow-gray-200/60 transition-shadow duration-500">
            <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                   <Pie
                       data={slide.chartData}
                       innerRadius={80}
                       outerRadius={120}
                       paddingAngle={5}
                       dataKey="value"
                       cornerRadius={8}
                       stroke="none"
                   >
                       {slide.chartData?.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} className="hover:opacity-80 transition-opacity cursor-pointer" />
                       ))}
                   </Pie>
                   <Tooltip 
                       contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '12px 20px', fontSize: '16px' }}
                       itemStyle={{ fontWeight: 600 }}
                   />
               </PieChart>
           </ResponsiveContainer>
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <span className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tighter">Total</span>
                <span className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest mt-1 md:mt-2">Allocation</span>
           </div>
       </div>
    </div>
  );

  const Timeline = () => (
    <div className="w-full max-w-7xl mx-auto flex flex-col justify-center">
         <div className="text-center mb-8 md:mb-12">
             <div className="animate-title inline-block">
                <TagPill text="Roadmap" colorIndex={index} />
             </div>
             <h2 className="animate-title text-4xl md:text-7xl font-bold text-gray-900 mt-2 md:mt-4">{slide.title}</h2>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {slide.milestones?.map((m, idx) => {
                 const theme = COLORS[idx % 4];
                 return (
                 <div key={idx} className="animate-visual relative group">
                     <div className={`h-full bg-white p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] border-2 border-gray-100 ${theme.hoverBorder} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col gap-3 md:gap-4 group-hover:border-opacity-50 will-change-transform`}>
                         <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center font-bold text-lg md:text-xl ${theme.bg} text-white transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                             {idx + 1}
                         </div>
                         <div>
                             <span className={`text-xs md:text-sm font-bold uppercase tracking-wider ${theme.icon} mb-1 md:mb-2 block`}>
                                 {m.month}
                             </span>
                             <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 md:mb-2">{m.title}</h3>
                             <p className="text-gray-500 text-base md:text-lg leading-relaxed group-hover:text-gray-700 transition-colors">{m.desc}</p>
                         </div>
                     </div>
                     {idx < (slide.milestones?.length || 0) - 1 && (
                         <div className="hidden md:block absolute top-1/2 -right-3 z-10 text-gray-300 transform -translate-y-1/2 group-hover:translate-x-1 transition-transform">
                             <ArrowRight size={24} />
                         </div>
                     )}
                 </div>
             )})}
         </div>
    </div>
  );

  const QASection = () => {
    const [openIndex, setOpenIndex] = React.useState<number | null>(0);

    return (
        <div className="w-full max-w-5xl mx-auto flex flex-col justify-center gap-6 md:gap-10">
            <div className="text-center">
                 <div className="animate-title inline-block">
                     <TagPill text="Discussion" colorIndex={index} />
                 </div>
                 <h2 className="animate-title text-4xl md:text-7xl font-bold text-gray-900 mt-2 md:mt-4">{slide.title}</h2>
            </div>
            
            <div className="grid grid-cols-1 gap-3 md:gap-5">
                {slide.qa?.map((qa, idx) => (
                    <div 
                        key={idx} 
                        className={`animate-visual border-2 rounded-2xl md:rounded-[2.5rem] overflow-hidden transition-all duration-300 ${openIndex === idx ? 'bg-white border-gray-900 shadow-xl scale-[1.01]' : 'bg-white border-gray-100 hover:border-gray-300 hover:shadow-lg'}`}
                    >
                        <button 
                            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                            className="w-full flex justify-between items-center p-5 md:p-8 text-left group"
                        >
                            <span className={`text-lg md:text-2xl font-bold ${openIndex === idx ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'} pr-3 md:pr-4 transition-colors`}>
                                {qa.question}
                            </span>
                            <div className={`p-2 md:p-3 rounded-full transition-all duration-300 flex-shrink-0 ${openIndex === idx ? 'bg-gray-900 text-white rotate-180' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'}`}>
                                <ChevronDown size={20} className="md:w-6 md:h-6" />
                            </div>
                        </button>
                        <motion.div
                            initial={false}
                            animate={{ height: openIndex === idx ? "auto" : 0, opacity: openIndex === idx ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                        >
                            <div className="px-5 md:px-8 pb-5 md:pb-8 pt-0 text-gray-600 text-base md:text-lg leading-relaxed max-w-4xl">
                                {qa.answer}
                            </div>
                        </motion.div>
                    </div>
                ))}
            </div>
        </div>
    );
  };

  return (
    // Lenis needs a scrollable container. We are using this div as the wrapper.
    <div ref={containerRef} className="w-full h-full max-h-screen overflow-y-auto no-scrollbar flex flex-col justify-start md:justify-center py-24 md:py-12 px-4 md:px-8">
      {/* We add a wrapper div for content to ensure Lenis has a clear content target */}
      <div className="w-full max-w-full flex flex-col items-center">
        {slide.type === SlideType.TITLE && <TitleSlide />}
        {slide.type === SlideType.BULLET_LEFT_IMG_RIGHT && <BulletLeftImgRight />}
        {slide.type === SlideType.BULLET_RIGHT_IMG_LEFT && <BulletRightImgLeft />}
        {slide.type === SlideType.CENTERED_TEXT && <CenteredText />}
        {slide.type === SlideType.BIG_NUMBER && <BigNumber />}
        {slide.type === SlideType.GRID_CARDS && <GridCards />}
        {slide.type === SlideType.CHART_PIE && <ChartPie />}
        {slide.type === SlideType.TIMELINE && <Timeline />}
        {slide.type === SlideType.QA && <QASection />}
      </div>
    </div>
  );
};