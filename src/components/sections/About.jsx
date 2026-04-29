import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-8 md:p-12 relative group">
            {/* Soft glow borders */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-neonPurple to-neonCyan rounded-2xl opacity-30 group-hover:opacity-60 transition duration-500 blur"></div>
            
            <div className="relative bg-dark/90 backdrop-blur-xl rounded-xl p-8 md:p-12">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                About <span className="text-gradient">Me</span>
              </h2>
              
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  I am a passionate software developer dedicated to crafting clean, high-performance, and visually stunning web applications. With a strong foundation in modern web technologies, I bridge the gap between design and engineering.
                </p>
                <p>
                  My approach focuses on creating <span className="text-white font-medium">memorable digital experiences</span> where complex problems are solved with elegant, interactive, and responsive solutions. I believe that good design is intuitive, and great engineering is invisible.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: "Experience", value: "3+ Years" },
                  { label: "Projects", value: "50+" },
                  { label: "Coffee", value: "Infinite" },
                  { label: "Passion", value: "100%" },
                ].map((stat, i) => (
                  <div key={i} className="text-center md:text-left">
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
