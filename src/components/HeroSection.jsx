import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Calendar, CheckCircle, Users, Play, Pause } from 'lucide-react';
import { kknData } from '../data/kknData';

const AnimatedCounter = ({ from = 0, to, duration = 2 }) => {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * (to - from) + from));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [from, to, duration]);

  return <span>{count}</span>;
};

// Reliable placeholder images for the background slider
const backgroundImages = [
  "/foto_tim/bersama.hero.jpeg",
  "https://images.unsplash.com/photo-1596443686812-2f45229eebc3?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1920&q=80"
];

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Auto-slide background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const toggleAudio = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play().catch(e => console.log("Audio play blocked", e));
    }
    setIsPlaying(!isPlaying);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0 bg-slate-900">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentImageIndex}
            src={backgroundImages[currentImageIndex]}
            alt="Hero Background"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Dark Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/90 z-10" />
      </div>
      
      {/* Invisible audio element */}
      <audio ref={audioRef} src="/instrumen.mp3" loop />
      
      {/* Audio Player Toggle */}
      <div className="absolute top-24 right-6 md:right-12 z-40">
        <button 
          onClick={toggleAudio}
          className="bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 shadow-lg p-3 rounded-full flex items-center justify-center text-white transition-all duration-300"
        >
          {isPlaying ? <Pause size={20} className="text-kkn-accent" /> : <Play size={20} className="text-white" />}
        </button>
      </div>

      <div className="container mx-auto px-6 relative z-20 flex flex-col items-center text-center mt-12">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-tight font-serif text-white">
            <span className="block drop-shadow-lg">Mengukir Cerita di</span>
            <span className="text-kkn-accent font-black drop-shadow-xl">Pau-Pau</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-2xl text-slate-200 mb-12 max-w-2xl mx-auto font-medium drop-shadow-md">
            Langkah awal mengabdi, merajut asa dan dedikasi sepenuh hati di Desa Sampulungan.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
            <a href="#proker" className="px-8 py-4 bg-kkn-primary hover:bg-kkn-secondary text-white font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(89,122,88,0.5)] hover:shadow-[0_0_30px_rgba(89,122,88,0.8)] flex items-center gap-2 group">
              Jelajahi Kisah Kami 
              <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
            </a>
          </motion.div>
          

        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
