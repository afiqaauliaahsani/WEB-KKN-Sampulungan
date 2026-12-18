import React from 'react';
import { MapPin, AtSign, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="relative bg-slate-900 text-slate-300 pt-20 pb-10 overflow-hidden border-t-4 border-kkn-primary">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-kkn-primary/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-kkn-secondary/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-16">
          
          {/* Logo & About (Takes 5 cols on lg) */}
          <div className="col-span-1 md:col-span-12 lg:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <img src="/logo.png" alt="Logo KKN" className="w-16 h-16 object-contain bg-white/10 p-2 rounded-xl backdrop-blur-sm" />
              <div>
                <h3 className="text-2xl font-serif font-bold text-white leading-tight">KKN-PMM</h3>
                <p className="text-kkn-accent font-bold tracking-widest text-sm">SAMPULUNGAN</p>
              </div>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed max-w-md">
              Membangun memori, menjejakkan bakti. Website ini adalah rekam jejak digital pengabdian kami untuk Desa Sampulungan yang penuh dengan cinta dan cerita.
            </p>
            
            <div className="flex flex-col gap-4">
              <a href="#" className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-kkn-primary/20 transition-colors">
                  <MapPin size={18} className="group-hover:text-kkn-primary transition-colors" />
                </div>
                <span>Posko Utama, Desa Sampulungan</span>
              </a>
              <a href="https://instagram.com/paupau.sampulung" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-pink-500/20 transition-colors">
                  <AtSign size={18} className="group-hover:text-pink-400 transition-colors" />
                </div>
                <span>@paupau.sampulung</span>
              </a>
              <a href="https://tiktok.com/@kkn_pmm.sampulungan" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <PlayCircle size={18} className="group-hover:text-cyan-400 transition-colors" />
                </div>
                <span>@kkn_pmm.sampulungan</span>
              </a>
            </div>
          </div>

          {/* Map (Takes 7 cols on lg) */}
          <div className="col-span-1 md:col-span-12 lg:col-span-7">
            <h4 className="text-lg font-bold text-white mb-6 font-serif">Lokasi Posko</h4>
            <div className="w-full h-[250px] md:h-[300px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group">
              <div className="absolute inset-0 bg-kkn-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63567.8920199104!2d119.34977465223849!3d-5.321350028751515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dbee2b89ebc1c3f%3A0xc3fec3f898de5d27!2sSampulungan%2C%20Kec.%20Galesong%20Utara%2C%20Kabupaten%20Takalar%2C%20Sulawesi%20Selatan!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[30%] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left">
            <p>© 2026 KKN-PMM Desa Sampulungan.</p>
            <p className="flex items-center gap-1.5">
              Developed by 
              <a href="https://instagram.com/afiqaauuliaaaa_" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white font-medium transition-colors border-b border-transparent hover:border-white">
                Afiqa Aulia
              </a>
            </p>
          </div>
          
          <motion.a 
            href="#hero"
            whileHover={{ y: -5 }}
            className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors shadow-lg"
          >
            <div className="w-3 h-3 border-t-2 border-l-2 border-white rotate-45 translate-y-[2px]" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
