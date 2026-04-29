import { motion } from 'framer-motion';

const skills = [
  { name: 'React', color: '#61DAFB' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Tailwind CSS', color: '#38B2AC' },
  { name: 'Next.js', color: '#FFFFFF' },
  { name: 'Node.js', color: '#339933' },
  { name: 'Three.js', color: '#000000' },
  { name: 'Framer Motion', color: '#0055FF' },
  { name: 'GraphQL', color: '#E10098' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold mb-4"
          >
            Technical <span className="text-gradient">Arsenal</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            A look at the technologies I use to build scalable, modern, and beautiful applications.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="glass-card p-6 flex flex-col items-center justify-center gap-4 group cursor-pointer transition-all duration-300 hover:border-white/30"
              style={{
                '--hover-color': skill.color,
              }}
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-[var(--hover-color)] transition-colors duration-300 shadow-[0_0_0_transparent] group-hover:shadow-[0_0_20px_var(--hover-color)]"
              >
                {/* Normally an icon here, using initial for now */}
                <span className="text-xl font-bold font-display" style={{ color: skill.color === '#000000' ? '#FFFFFF' : skill.color }}>
                  {skill.name.charAt(0)}
                </span>
              </div>
              <span className="font-medium text-gray-300 group-hover:text-white transition-colors">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
