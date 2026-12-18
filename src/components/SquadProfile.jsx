import React from 'react';
import { motion } from 'framer-motion';
import { kknData } from '../data/kknData';
import { Quote, Flame, MapPin, Calendar } from 'lucide-react';

const ProfileCard = ({ member, index, isDosen }) => {
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group w-full [perspective:1000px] ${isDosen ? 'h-[360px]' : 'h-[400px]'}`}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] cursor-pointer ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden [backface-visibility:hidden]">
          <div className="w-full h-full bg-white rounded-2xl overflow-hidden border border-black/5 flex flex-col shadow-lg relative">
            <div className="absolute inset-0 bg-gradient-to-t from-kkn-text via-kkn-text/30 to-transparent z-10 opacity-90" />
            <img 
              src={member.image} 
              alt={member.name} 
              className="w-full h-full object-cover object-top"
            />
            {/* Role badge at top left */}
            <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 items-start">
              <span className="bg-kkn-primary/90 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm shadow-lg border border-white/20 uppercase tracking-wider">
                {member.role}
              </span>
            </div>
            
            {/* Name and Major at the bottom */}
            <div className="absolute bottom-0 left-0 w-full p-6 z-20 text-left">
              <h3 className="text-2xl font-bold text-white font-serif leading-tight">{member.name}</h3>
              {member.major && (
                <p className="text-[#f7b6c1] font-bold text-sm tracking-wide mt-1">{member.major}</p>
              )}
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 h-full w-full rounded-2xl bg-white border border-kkn-primary/20 p-6 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-center items-center text-center shadow-xl">
          
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-kkn-accent mb-4 mx-auto shadow-md">
            <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
          </div>
          
          <h3 className="text-xl font-bold text-kkn-text mb-1 font-serif">{member.name}</h3>
          {member.major && (
            <p className="text-xs text-slate-500 mb-2 font-medium">{member.major}</p>
          )}
          <div className="w-12 h-1 bg-gradient-to-r from-kkn-primary to-kkn-secondary mx-auto rounded-full mb-6" />
          
          <div className="relative mb-6">
            <Quote className="absolute -top-3 -left-3 text-kkn-accent/40" size={24} />
            <p className="text-slate-600 italic px-4 font-semibold text-sm">
              "{member.quotes}"
            </p>
            <Quote className="absolute -bottom-3 -right-3 text-kkn-accent/40 rotate-180" size={24} />
          </div>
          
          <div className="mt-auto w-full pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-kkn-secondary">
            <Flame size={18} />
            <span className="text-sm font-bold uppercase tracking-wider">{member.role}</span>
          </div>
          
        </div>

      </div>
    </motion.div>
  );
};

const SquadProfile = () => {
  return (
    <section id="squad" className="py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-kkn-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-kkn-secondary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-kkn-text">Profil <span className="text-gradient">Anggota Posko</span></h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
            Keluarga baru, cerita baru, dan kelakuan unik dari setiap anggota yang bikin rindu.
          </p>
        </div>

        {/* Dosen Pembimbing Lapangan */}
        <div className="relative flex justify-center items-center mb-10">
          
          {/* Background Watermark */}
          <div className="absolute inset-0 flex justify-between items-center pointer-events-none z-0 opacity-[0.03]">
            <span className="text-[150px] md:text-[200px] font-black tracking-tighter text-kkn-text hidden lg:block -ml-10 select-none">DPL</span>
            <span className="text-[150px] md:text-[200px] font-black tracking-tighter text-kkn-text hidden lg:block -mr-10 select-none">KKN</span>
          </div>

          <div className="w-full flex flex-col md:flex-row justify-center items-center gap-8 lg:gap-16 z-10 relative">
            
            {kknData.team.filter(m => m.id === 0 || m.id === 99).map((member, index) => (
              <div key={member.id} className="w-full max-w-[280px] relative">
                 {/* Glowing aura behind the card */}
                 <div className={`absolute inset-0 blur-[60px] rounded-full scale-150 pointer-events-none ${member.id === 0 ? 'bg-kkn-primary/15' : 'bg-kkn-secondary/15'}`} />
                 <ProfileCard member={member} index={index} isDosen={true} />
              </div>
            ))}

          </div>
        </div>

        {/* Squad Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kknData.team.filter(m => m.id !== 0 && m.id !== 99).map((member, index) => (
            <ProfileCard key={member.id} member={member} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SquadProfile;
