import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: ["Machine Learning", "NLP", "Computer Vision", "LLMs", "Generative AI", "Data Pipelines"]
  },
  {
    title: "Libraries & Tools",
    skills: ["NumPy", "Pandas", "Scikit-Learn", "OpenCV", "Hugging Face", "LangChain", "LangGraph", "FAISS", "Docker"]
  },
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "Java", "C++", "C"]
  },
  {
    title: "Frontend & Backend",
    skills: ["React", "Next.js", "Tailwind", "FastAPI", "Flask", "Node.js"]
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "ChromaDB"]
  }
]

const SkillUniverse = () => {
  return (
    <section className="py-20 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Skill Universe</h2>
          <p className="text-muted-foreground">The technologies that power my systems.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-6 rounded-3xl group hover:border-primary/50 transition-all duration-500 relative"
            >
              {/* Decorative background glow based on hover */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 rounded-3xl transition-colors duration-500" />
              
              <h3 className="text-xl font-bold mb-6 text-foreground relative z-10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map(skill => (
                  <span 
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-primary/20 hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default SkillUniverse
