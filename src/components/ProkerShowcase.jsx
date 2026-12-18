import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { kknData } from '../data/kknData';
import confetti from 'canvas-confetti';
import { X, Heart, ChevronRight, ChevronLeft } from 'lucide-react';

const BeforeAfterSlider = ({ before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  
  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };
  
  const handleTouch = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  if (!after) {
    return <img src={before} alt="Proker" className="w-full h-full object-cover" />;
  }

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden cursor-ew-resize select-none"
      onMouseMove={handleMove}
      onTouchMove={handleTouch}
    >
      <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover grayscale-[30%]" />
      <div 
        className="absolute inset-0 w-full h-full object-cover overflow-hidden" 
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] z-10 flex items-center justify-center pointer-events-none"
        style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
      >
        <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-lg border border-slate-200">
          <div className="flex space-x-[2px]">
            <ChevronLeft size={10} className="text-slate-800" />
            <ChevronRight size={10} className="text-slate-800" />
          </div>
        </div>
      </div>
      <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-[10px] font-bold text-white z-20">BEFORE</div>
      <div className="absolute top-2 right-2 px-2 py-1 bg-kkn-primary/90 backdrop-blur-sm rounded text-[10px] font-bold text-white z-20">AFTER</div>
    </div>
  );
};

const ProkerModal = ({ proker, onClose }) => {
  const triggerConfetti = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x, y },
      colors: ['#5C8363', '#386676', '#F4A4A6']
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-slate-100 rounded-2xl shadow-2xl relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/80 shadow-md text-slate-800 hover:bg-kkn-accent hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="h-64 sm:h-80 md:h-96 w-full relative">
           <BeforeAfterSlider before={proker.beforeImage} after={proker.afterImage} />
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-kkn-primary/10 text-kkn-primary border border-kkn-primary/20">
              {proker.category}
            </span>
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-kkn-secondary/10 text-kkn-secondary border border-kkn-secondary/20">
              {proker.status}
            </span>
          </div>
          
          <h2 className="text-3xl font-bold mb-4 font-serif text-kkn-text">{proker.title}</h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-8">{proker.description}</p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-100">
              <h3 className="text-slate-500 text-sm font-semibold mb-2 uppercase tracking-wider">Capaian / Output</h3>
              <p className="text-2xl font-bold text-kkn-primary">{proker.metrics}</p>
            </div>
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-slate-500 text-sm font-semibold mb-2 uppercase tracking-wider">Beri Apresiasi</h3>
                <p className="text-sm font-medium text-slate-600">Dukung program kerja ini!</p>
              </div>
              <button 
                onClick={triggerConfetti}
                className="w-14 h-14 rounded-full bg-gradient-to-tr from-kkn-accent to-pink-300 flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg border-2 border-white"
              >
                <Heart size={24} className="text-white fill-current" />
              </button>
            </div>
          </div>

          {proker.gallery && proker.gallery.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-4 font-serif text-kkn-text">Galeri Kegiatan</h3>
              <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
                {proker.gallery.map((img, i) => (
                  <img key={i} src={img} alt={`Gallery ${i}`} className="w-64 h-40 object-cover rounded-xl snap-center shrink-0 border border-slate-200 shadow-sm" />
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProkerShowcase = () => {
  const [selectedProker, setSelectedProker] = useState(null);

  return (
    <section id="proker" className="py-24 relative z-10">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 font-serif text-kkn-text"
          >
            Showcase <span className="text-kkn-primary">Program Kerja</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 font-medium"
          >
            Jejak aksi nyata dan kontribusi kami untuk pembangunan dan pemberdayaan Desa.
          </motion.p>
        </div>

        {/* Grid Cards */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {kknData.proker.map((proker) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={proker.id}
                className="group perspective-1000"
              >
                <div 
                  onClick={() => setSelectedProker(proker)}
                  className="glass-panel rounded-2xl overflow-hidden cursor-pointer h-full border border-black/5 group-hover:border-kkn-primary/30 transition-all duration-500 hover:shadow-2xl transform-gpu group-hover:-translate-y-2 group-hover:rotate-x-2 group-hover:rotate-y-2"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="h-48 relative overflow-hidden bg-slate-100">
                    <img src={proker.beforeImage} alt={proker.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-80" />
                    
                    <div className="absolute top-3 right-3 flex gap-2">
                         <span className="px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-lg">
                           {proker.category}
                         </span>
                    </div>
                  </div>
                  
                  <div className="p-6 relative z-10 bg-white/50">
                    <h3 className="text-xl font-bold mb-2 font-serif text-kkn-text group-hover:text-kkn-secondary transition-colors">
                      {proker.title}
                    </h3>
                    <p className="text-slate-600 text-sm line-clamp-2 font-medium">{proker.description}</p>
                    
                    <div className="mt-6 flex items-center text-sm font-bold text-kkn-secondary group-hover:translate-x-2 transition-transform">
                      Lihat Detail <ChevronRight size={16} className="ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProker && (
          <ProkerModal proker={selectedProker} onClose={() => setSelectedProker(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProkerShowcase;
