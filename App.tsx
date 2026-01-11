
import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ParallaxBackground } from './components/ParallaxBackground';
import { FloatingElements } from './components/FloatingElements';
import { SECTIONS } from './constants';
import { GoogleGenAI } from '@google/genai';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const [aiInsight, setAiInsight] = useState<string>("");
  const [loadingInsight, setLoadingInsight] = useState(false);

  const fetchInsight = async () => {
    setLoadingInsight(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'Give me a short, powerful 1-sentence manifesto about futuristic design and digital evolution.',
      });
      setAiInsight(response.text || "Evolution is not a choice, it is a digital imperative.");
    } catch {
      setAiInsight("The future belongs to those who dare to architect it.");
    } finally {
      setLoadingInsight(false);
    }
  };

  useEffect(() => { fetchInsight(); }, []);

  return (
    <div className="relative min-h-screen">
      <Navbar />
      
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-blue-500/50 origin-left z-[60]" style={{ scaleX }} />

      <main>
        {SECTIONS.map((section, index) => (
          <Section 
            key={section.id} 
            section={section} 
            index={index} 
            totalSections={SECTIONS.length}
          />
        ))}

        {/* AI Neural Core Section */}
        <section className="relative h-[150vh] flex flex-col items-center justify-center bg-[#050608] overflow-hidden px-6">
          <FloatingElements />
          
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
               className="w-[800px] h-[800px] border border-blue-500/20 rounded-full flex items-center justify-center"
             >
                <div className="w-[600px] h-[600px] border border-cyan-500/10 rounded-full" />
             </motion.div>
          </div>

          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="text-center max-w-4xl z-10 space-y-12"
          >
            <div className="relative inline-block">
               <motion.div 
                 animate={{ 
                   scale: loadingInsight ? [1, 1.2, 1] : 1,
                   boxShadow: loadingInsight ? ["0 0 20px #3b82f6", "0 0 60px #3b82f6", "0 0 20px #3b82f6"] : "0 0 20px #1e293b"
                 }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-full blur-[1px] mx-auto mb-12 flex items-center justify-center"
               >
                 <div className="w-20 h-20 bg-[#050608] rounded-full flex items-center justify-center overflow-hidden">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-1 bg-blue-500/40" 
                    />
                 </div>
               </motion.div>
            </div>

            <h2 className="text-blue-400 font-sync text-[10px] uppercase tracking-[1em] mb-4">Neural Synthesis</h2>
            <motion.p 
              key={aiInsight}
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              className="text-3xl md:text-5xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30 italic font-sync"
            >
              {loadingInsight ? "EXTRACTING INTELLECT..." : `"${aiInsight}"`}
            </motion.p>
            
            <button 
              onClick={fetchInsight}
              disabled={loadingInsight}
              className="group relative px-10 py-4 font-bold overflow-hidden transition-all bg-transparent border border-white/20 rounded-none uppercase text-xs tracking-[0.5em] hover:border-blue-500"
            >
              <div className="absolute inset-0 w-0 bg-blue-600 transition-all group-hover:w-full -z-10" />
              <span className="group-hover:text-white transition-colors">Generate Protocol</span>
            </button>
          </motion.div>
        </section>

        <footer className="py-32 bg-black text-white/30 border-t border-white/5 px-8 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
           <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-24 relative z-10">
              <div className="space-y-8">
                <div className="font-sync text-2xl font-bold text-white tracking-tighter">SEGESTA</div>
                <p className="max-w-xs text-sm leading-loose">Pioneering the intersection of algorithmic precision and human emotion. We don't build websites; we build ecosystems.</p>
              </div>
              <div className="flex flex-col space-y-4">
                <span className="text-white text-[10px] font-sync tracking-widest uppercase mb-4 opacity-50">Intelligence Hub</span>
                {['Metaverse', 'Spatial Web', 'Neuromorphic', 'Protocol 7'].map(item => (
                  <a key={item} href="#" className="hover:text-blue-400 transition-colors flex items-center space-x-2 group">
                    <div className="w-0 h-[1px] bg-blue-500 transition-all group-hover:w-4" />
                    <span>{item}</span>
                  </a>
                ))}
              </div>
              <div className="text-right flex flex-col justify-between">
                <div>
                   <p className="text-white font-sync text-4xl mb-2">2025©</p>
                   <p className="text-[10px] tracking-widest uppercase">System Status: Active</p>
                </div>
                <div className="mt-12 md:mt-0 flex justify-end space-x-6 text-[10px] tracking-widest font-sync">
                   <a href="#" className="hover:text-white">TW</a>
                   <a href="#" className="hover:text-white">IG</a>
                   <a href="#" className="hover:text-white">LI</a>
                </div>
              </div>
           </div>
        </footer>
      </main>
    </div>
  );
};

interface SectionProps {
  section: any;
  index: number;
  totalSections: number;
}

const Section: React.FC<SectionProps> = ({ section, index, totalSections }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  // 3D Tilt Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const sectionPart = 1 / (totalSections + 1);
  const start = index * sectionPart;
  const end = (index + 1) * sectionPart;

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.05]);
  const backgroundTextX = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);

  return (
    <section 
      ref={containerRef}
      id={section.id}
      className="relative h-[250vh] flex flex-col items-center justify-start overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <ParallaxBackground image={section.image} depth={0.6} />
      
      {/* Massive Background Kinetic Text */}
      <motion.div 
        style={{ x: backgroundTextX }}
        className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap opacity-[0.03] select-none pointer-events-none z-0"
      >
        <h2 className="text-[40vw] font-bold font-sync uppercase leading-none outline-text">{section.title}</h2>
      </motion.div>

      <motion.div 
        style={{ opacity, scale, perspective: 1000 }}
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center p-8 z-10"
      >
        <motion.div 
          style={{ rotateX, rotateY }}
          className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Content Card */}
          <div className="relative group">
            <motion.div 
               style={{ y: contentY }}
               className="relative p-12 backdrop-blur-3xl bg-white/[0.02] border border-white/10 rounded-[40px] shadow-2xl overflow-hidden"
            >
               {/* Refractive Light Sweeps */}
               <motion.div 
                 animate={{ left: ['-100%', '200%'] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                 className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[45deg] pointer-events-none"
               />
               
               <div className="space-y-6 relative z-10">
                  <div className="flex items-center space-x-4">
                     <div className={`w-8 h-[1px] bg-gradient-to-r ${section.accent}`} />
                     <span className="text-[10px] font-sync tracking-[0.5em] text-blue-400 uppercase">{section.subtitle || "Protocol Meta"}</span>
                  </div>
                  
                  <h1 className={`text-5xl md:text-7xl font-bold font-sync bg-clip-text text-transparent bg-gradient-to-br ${section.accent} leading-tight`}>
                    {section.title}
                  </h1>
                  
                  <p className="text-lg md:text-xl leading-relaxed text-gray-400 font-light max-w-lg">
                    {section.description}
                  </p>

                  <div className="pt-8 flex space-x-6">
                    <button className="px-8 py-4 bg-white text-black text-xs font-bold font-sync tracking-widest uppercase hover:bg-blue-500 hover:text-white transition-all">
                      Initialize
                    </button>
                    <button className="px-8 py-4 border border-white/20 text-white text-xs font-bold font-sync tracking-widest uppercase hover:border-white transition-all">
                      Data Sheet
                    </button>
                  </div>
               </div>
            </motion.div>

            {/* Floating Geometric Elements (relative to card) */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-12 -right-12 w-32 h-32 border border-white/10 rounded-full flex items-center justify-center pointer-events-none"
            >
               <div className="w-2 h-2 bg-blue-500 rounded-full" />
            </motion.div>
          </div>

          {/* Instrumentation Side (Visual Engineering) */}
          <div className="hidden lg:flex flex-col space-y-12">
             {/* Circular Oscilloscope */}
             <div className="relative w-full aspect-square flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-20">
                   <circle cx="50" cy="50" r="48" fill="none" stroke="white" strokeWidth="0.1" strokeDasharray="1 3" />
                   <motion.path 
                     animate={{ d: [
                       "M 20 50 Q 35 20 50 50 T 80 50",
                       "M 20 50 Q 35 80 50 50 T 80 50",
                       "M 20 50 Q 35 20 50 50 T 80 50"
                     ] }}
                     transition={{ duration: 4, repeat: Infinity }}
                     d="M 20 50 Q 35 20 50 50 T 80 50" 
                     stroke="cyan" 
                     strokeWidth="0.5" 
                     fill="none" 
                   />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="text-[8px] font-sync text-white/40 tracking-[1em] uppercase rotate-90">Scanning System...</div>
                </div>
             </div>

             {/* Grid Data Blocks */}
             <div className="grid grid-cols-2 gap-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="p-6 border border-white/5 bg-white/[0.01] rounded-2xl relative group overflow-hidden">
                     <div className="text-[10px] font-sync text-blue-500 mb-2">00{i}_NODE</div>
                     <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          animate={{ width: ['20%', '90%', '40%'] }}
                          transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                          className={`h-full bg-gradient-to-r ${section.accent}`} 
                        />
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Edge Instrumentation */}
      <div className="absolute left-4 inset-y-0 flex flex-col justify-between py-12 pointer-events-none">
         <div className="text-[8px] font-sync tracking-widest opacity-20 uppercase [writing-mode:vertical-lr] rotate-180">Protocol_0x{index}</div>
         <div className="h-32 w-[1px] bg-gradient-to-b from-transparent via-blue-500/50 to-transparent mx-auto" />
         <div className="text-[8px] font-sync tracking-widest opacity-20 uppercase [writing-mode:vertical-lr]">System.Active</div>
      </div>
    </section>
  );
};

export default App;
