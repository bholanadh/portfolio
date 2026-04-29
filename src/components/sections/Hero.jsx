import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import profileImg from '../../assets/profile.png';
import HeroScene from '../3d/HeroScene';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      id="home"
    >
      <HeroScene />
      
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Content */}
        <motion.div 
          style={{ y: yText, opacity: opacityText }}
          className="flex flex-col items-start space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium text-neonCyan"
          >
            Welcome to my universe
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-display font-extrabold leading-tight"
          >
            Code. <span className="text-gradient">Create.</span> <br /> Innovate.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-gray-400 text-lg md:text-xl max-w-lg"
          >
            Building immersive digital experiences with modern web technologies. I bring ideas to life inside the browser.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="pt-4 flex gap-4"
          >
            <a href="#projects" className="group relative px-8 py-4 rounded-full bg-white text-dark font-bold overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
              <span className="relative z-10">Explore My Work</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-neonCyan to-neonPurple opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content - 3D Profile Avatar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative flex justify-center lg:justify-end perspective-1000"
        >
          {/* Holographic Ring */}
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border-2 border-neonCyan/30 border-t-neonPurple border-b-neonPink animate-spin-slow" style={{ animationDuration: '10s' }} />
          <div className="absolute w-80 h-80 md:w-[26rem] md:h-[26rem] rounded-full border border-white/5 border-l-neonCyan/50 border-r-neonPurple/50 animate-spin-reverse-slow" style={{ animationDuration: '15s' }} />
          
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_50px_rgba(138,43,226,0.3)] z-10 my-8"
          >
            <img 
              src={profileImg} 
              alt="3D Profile Avatar" 
              className="w-full h-full object-cover"
            />
            {/* Glow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neonPurple/20 to-transparent mix-blend-overlay"></div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
