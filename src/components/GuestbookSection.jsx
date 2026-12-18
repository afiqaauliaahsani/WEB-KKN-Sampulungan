import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Heart, Flame, MessageCircle } from 'lucide-react';

const initialMessages = [
  { id: 1, name: "Pak Kades", role: "Warga/Aparatur", message: "Terima kasih anak-anak KKN sudah banyak membantu desa kami. Sukses selalu!", reaction: "❤️", count: 12 },
  { id: 2, name: "Budi", role: "Pemuda Desa", message: "Kapan-kapan main lagi ya mas mbak, kangen main volly bareng wkwk", reaction: "🔥", count: 8 },
  { id: 3, name: "Bu DPL", role: "Dosen Pembimbing", message: "Bangga melihat progres kalian selama 45 hari. Tetap semangat!", reaction: "👏", count: 5 },
  { id: 4, name: "Siti Nurhaliza", role: "Anggota", message: "Gak kerasa udah mau pisah aja, lunasin kas woi! 😂", reaction: "🔥", count: 24 },
  { id: 5, name: "Bu RT 02", role: "Warga", message: "Makasih udah bantuin posyandu tiap minggu. Sehat-sehat ya neng.", reaction: "❤️", count: 15 },
  { id: 6, name: "Bima Arya", role: "Anggota", message: "Posko ter-solid, meskipun banyak drama wkwk", reaction: "👏", count: 18 },
];

const GuestbookSection = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [formData, setFormData] = useState({ name: '', role: 'Warga', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollRef = useRef(null);
  
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    
    let scrollVal = 0;
    const step = () => {
      scrollVal += 0.5;
      if (scrollVal >= el.scrollHeight / 2) {
        scrollVal = 0;
      }
      el.scrollTop = scrollVal;
      window.requestAnimationFrame(step);
    };
    
    const animation = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animation);
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      const newMessage = {
        id: Date.now(),
        ...formData,
        reaction: "❤️",
        count: 0
      };
      
      setMessages([newMessage, ...messages]);
      setFormData({ name: '', role: 'Warga', message: '' });
      setIsSubmitting(false);
    }, 800);
  };

  const handleReaction = (id) => {
    setMessages(messages.map(msg => {
      if (msg.id === id) {
        return { ...msg, count: msg.count + 1 };
      }
      return msg;
    }));
  };

  const displayMessages = [...messages, ...messages];

  return (
    <section id="guestbook" className="py-24 relative overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-gradient-to-tr from-kkn-primary/10 to-kkn-accent/10 blur-[150px] pointer-events-none rounded-full" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-kkn-text">Buku <span className="text-gradient">Kenangan</span></h2>
              <p className="text-slate-600 text-lg font-medium">
                Tinggalkan pesan, kesan, atau sekadar sapaan untuk kami. Kenangan ini akan selalu abadi.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-kkn-bg/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-slate-200">
              <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Nama Lengkap</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-kkn-text focus:outline-none focus:border-kkn-primary focus:ring-2 focus:ring-kkn-primary/20 transition-colors shadow-sm font-medium"
                  placeholder="Masukkan nama Anda..."
                  required
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Peran / Sebagai</label>
                <select 
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-kkn-text focus:outline-none focus:border-kkn-primary focus:ring-2 focus:ring-kkn-primary/20 transition-colors appearance-none shadow-sm font-medium"
                >
                  <option value="Warga">Warga Desa</option>
                  <option value="Pemuda">Pemuda Desa</option>
                  <option value="DPL">Dosen Pembimbing</option>
                  <option value="Anggota">Anggota Posko</option>
                  <option value="Tamu">Tamu Lainnya</option>
                </select>
              </div>
              
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Pesan & Kesan</label>
                <textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-kkn-text focus:outline-none focus:border-kkn-primary focus:ring-2 focus:ring-kkn-primary/20 transition-colors resize-none h-32 shadow-sm font-medium"
                  placeholder="Tulis kenangan atau pesan manis..."
                  required
                />
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-kkn-primary to-kkn-secondary hover:opacity-90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Mengirim...</span>
                ) : (
                  <>Kirim Pesan <Send size={18} /></>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right: Marquee/Masonry Wall */}
          <div className="h-[600px] relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white z-10 pointer-events-none" />
            
            <div 
              ref={scrollRef}
              className="h-full overflow-y-hidden flex flex-col gap-4 px-2"
            >
              <AnimatePresence>
                {displayMessages.map((msg, index) => (
                  <motion.div 
                    key={`${msg.id}-${index}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-kkn-accent/30 transition-all relative group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-kkn-text text-lg font-serif">{msg.name}</h4>
                        <span className="text-xs font-bold text-white bg-kkn-accent/80 px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">{msg.role}</span>
                      </div>
                      <MessageCircle size={20} className="text-slate-400" />
                    </div>
                    
                    <p className="text-slate-600 mb-4 font-medium">{msg.message}</p>
                    
                    <div className="flex justify-end border-t border-slate-100 pt-3">
                      <button 
                        onClick={() => handleReaction(msg.id)}
                        className="flex items-center gap-1 text-sm bg-slate-50 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-full transition-colors shadow-sm"
                      >
                        <span className="text-lg">{msg.reaction}</span> 
                        <span className="font-bold text-slate-500">{msg.count}</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default GuestbookSection;
