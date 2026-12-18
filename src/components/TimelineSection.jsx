import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { kknData } from '../data/kknData';
import { CalendarDays, ArrowRight, ArrowLeft, ArrowDown } from 'lucide-react';

const ImageCarousel = ({ item }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const images = item.gallery && item.gallery.length > 0 ? item.gallery : [item.image];

  useEffect(() => {
    let interval;
    if (isHovered && images.length > 1) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 2500);
    } else {
      setCurrentIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  return (
    <div 
      className="w-full h-48 rounded-xl overflow-hidden border border-slate-200 mt-auto relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered(!isHovered)}
    >
      {/* Background static image so it doesn't blink on first load */}
      <img src={images[0]} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
      
      <AnimatePresence mode="wait">
        <motion.img 
          key={currentIndex}
          src={images[currentIndex]}
          alt={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover" 
        />
      </AnimatePresence>

      {/* Hover prompt for single image */}
      {!isHovered && images.length > 1 && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
          <span className="bg-white/80 backdrop-blur-sm text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            Hover to view
          </span>
        </div>
      )}

      {/* Pagination dots for gallery */}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 z-10">
          {images.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-4 bg-white shadow-sm' : 'w-1.5 bg-white/50'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const TimelineSection = () => {
  const [cols, setCols] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setCols(3); // lg
      else if (window.innerWidth >= 768) setCols(2); // md
      else setCols(1); // sm
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Chunk timeline data into rows
  const rows = [];
  for (let i = 0; i < kknData.timeline.length; i += cols) {
    rows.push(kknData.timeline.slice(i, i + cols));
  }

  return (
    <section id="timeline" className="py-24 relative bg-slate-50/50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 font-serif text-kkn-text"
          >
            Diary <span className="text-kkn-primary">Perjalanan</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 max-w-2xl mx-auto text-lg font-medium"
          >
            Garis waktu dari hari pertama hingga saat perpisahan yang penuh makna.
          </motion.p>
        </div>

        <div className="flex flex-col gap-8 md:gap-16 relative">
          {rows.map((row, rowIndex) => {
            const isReverse = rowIndex % 2 === 1;
            const isLastRow = rowIndex === rows.length - 1;
            
            // offset for desktop line is half of a column's width
            const offset = (100 / cols) / 2;
            
            return (
              <div 
                key={rowIndex} 
                className="relative flex flex-col pt-0 md:pt-20"
              >
                {/* DESKTOP PATHING (Dashed Lines) */}
                {cols > 1 && (
                  <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none z-0 hidden md:block">
                    {/* Horizontal Line passing through dots */}
                    <motion.div 
                      className={`absolute top-10 h-0 border-t-[4px] border-dashed border-kkn-primary/50 -mt-[2px]`}
                      style={{ left: `${offset}%`, right: `${offset}%` }}
                      initial={{ clipPath: !isReverse ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }}
                      whileInView={{ clipPath: 'inset(-10px -10px -10px -10px)' }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
                    />
                    
                    {/* Vertical Line connecting to next row (Straight down) */}
                    {!isLastRow && (
                      <motion.div 
                        className={`absolute top-10 h-[calc(100%+4rem)] border-dashed border-kkn-primary/50 -mt-[2px] ${
                          !isReverse 
                            ? 'border-r-[4px]' 
                            : 'border-l-[4px]'
                        }`}
                        style={{ [!isReverse ? 'right' : 'left']: `calc(${offset}% - 2px)` }}
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        whileInView={{ clipPath: 'inset(-10px -10px -10px -10px)' }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 1, delay: 1.5, ease: "easeInOut" }}
                      />
                    )}
                  </div>
                )}

                <div className={`flex flex-col ${cols > 1 && isReverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 relative z-10`}>
                  {row.map((item, itemIndex) => {
                    return (
                      <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: itemIndex * 0.15 }}
                        className="flex-1 relative group pl-10 md:pl-0"
                      >
                        {/* Mobile Continuous Line */}
                        {cols === 1 && !isLastRow && (
                          <motion.div 
                            className="md:hidden absolute top-10 left-0 h-[calc(100%+2rem)] w-0 border-l-[4px] border-dashed border-kkn-primary/50 -ml-[2px] z-0" 
                            initial={{ clipPath: 'inset(0 0 100% 0)' }}
                            whileInView={{ clipPath: 'inset(-10px -10px -10px -10px)' }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
                          />
                        )}

                        {/* Desktop Dot */}
                        <div className="hidden md:flex absolute -top-14 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-[4px] border-kkn-primary shadow-lg items-center justify-center z-20">
                          <div className="w-2 h-2 rounded-full bg-kkn-accent animate-pulse" />
                        </div>

                        {/* Mobile Dot */}
                        <div className="md:hidden absolute top-10 left-0 w-6 h-6 rounded-full bg-white border-[3px] border-kkn-primary shadow-lg flex items-center justify-center z-20 transform -translate-x-1/2 -translate-y-1/2">
                          <div className="w-1.5 h-1.5 rounded-full bg-kkn-accent animate-pulse" />
                        </div>

                        {/* Card Content */}
                        <div className="glass-panel p-6 rounded-2xl h-full border border-black/5 hover:border-kkn-primary/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 bg-white relative overflow-hidden flex flex-col">
                        <div 
                          className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500 bg-cover bg-center mix-blend-multiply"
                          style={{ backgroundImage: `url(${item.image})` }}
                        />
                        
                        <div className="relative z-10 flex-1 flex flex-col">
                          <div className="flex justify-between items-start mb-4">
                            <span className="inline-block px-3 py-1 text-xs font-bold rounded-full bg-kkn-accent/10 text-pink-700 border border-kkn-accent/20 uppercase tracking-wider">
                              {item.tag}
                            </span>
                            <div className="flex items-center gap-2 text-kkn-secondary text-sm font-bold bg-kkn-secondary/10 px-3 py-1 rounded-full">
                              <CalendarDays size={14} />
                              {item.date}
                            </div>
                          </div>
                          
                          <h3 className="text-2xl font-bold text-kkn-text mb-3 font-serif group-hover:text-kkn-secondary transition-colors">{item.title}</h3>
                          <p className="text-slate-600 leading-relaxed mb-6 font-medium text-sm flex-1">
                            {item.description}
                          </p>
                          
                          <ImageCarousel item={item} />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
                
                {/* Empty placeholders to maintain grid alignment on last row if it's not full */}
                {cols > 1 && row.length < cols && Array.from({ length: cols - row.length }).map((_, i) => (
                  <div key={`empty-${i}`} className="flex-1 hidden md:block" />
                ))}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
