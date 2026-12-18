import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';

const SplashScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Disable scroll while loading
    document.body.style.overflow = 'hidden';
    
    const timer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = 'auto';
    }, 2800); // 2.8 seconds loading screen

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] bg-kkn-bg flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative">
            {/* Pulsing glow behind logo */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 0.5 }}
              transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
              className="absolute inset-0 bg-kkn-primary blur-[40px] rounded-full"
            />
            
            <motion.img 
              src="/logo.png" 
              alt="Logo KKN" 
              initial={{ y: 20, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-32 h-32 md:w-40 md:h-40 object-contain relative z-10"
            />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 text-center"
          >
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-kkn-text tracking-wide">Memori KKN-PMM</h1>
            <p className="text-kkn-primary font-bold mt-2 uppercase tracking-widest text-xs md:text-sm">Desa Sampulungan</p>
          </motion.div>

          {/* Interactive Flying Plane & Loading Bar */}
          <div className="relative mt-12 flex flex-col items-center w-64">
            
            {/* The Flying Plane */}
            <motion.div
              initial={{ x: -128, y: -15, rotate: 30, opacity: 0 }}
              animate={{ 
                x: [-128, 128, 600], 
                y: [-15, -15, -600], 
                rotate: [30, 30, -15], 
                opacity: [0, 1, 1, 0],
                scale: [1, 1, 1.5]
              }}
              transition={{ 
                duration: 2.8,
                times: [0, 0.1, 0.7, 1], // Appear, move across, fly away
                ease: ["linear", "linear", "easeIn"]
              }}
              className="absolute text-kkn-primary drop-shadow-md z-20"
            >
              <Send size={28} />
            </motion.div>

            {/* Loading bar progress */}
            <div className="w-full h-1.5 bg-black/10 rounded-full overflow-hidden mt-4 relative z-10">
              <motion.div 
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.96, ease: "linear" }}
                className="h-full bg-gradient-to-r from-kkn-primary to-kkn-secondary rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
