import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Code2, Activity } from 'lucide-react'

const projects = [
  {
    title: "PALLAVI",
    subtitle: "Voice Intelligence Complaint Platform",
    github: "https://github.com/jayanarayanmenonnettath2024aids/PALLAVI",
    description: "End-to-end voice complaint system with speech recognition and NLP.",
    flow: "Voice Input → Speech Recognition → NLP Engine → Intent Classification → Smart Routing",
    tech: ["Python", "FastAPI", "NLP"],
    impact: "90%+ accuracy, 70% workflow reduction",
  },
  {
    title: "ParkEase",
    subtitle: "Computer Vision Smart Parking System",
    award: "🏆 Winner",
    github: "https://github.com/jayanarayanmenonnettath2024aids/PARKEASE_NOVACORE",
    description: "Real-time parking slot detection using computer vision.",
    flow: "Camera → OpenCV Engine → Slot Detection → FastAPI → Dashboard",
    tech: ["OpenCV", "Python", "FastAPI", "React"],
    impact: "Parking search reduced from 15-30 mins to under 2 mins",
  },
  {
    title: "UnifyOps",
    subtitle: "Enterprise Data Intelligence Platform",
    award: "🥉 3rd Place",
    github: "https://github.com/jayanarayanmenonnettath2024aids/omni",
    description: "Unifies data across ERP, Emails, PDFs, and Sheets using AI.",
    flow: "Multi-modal Data → AI Pipeline → Analytics",
    tech: ["Python", "Data Engineering", "LLMs"],
    impact: "35% redundancy reduction, 25% efficiency improvement",
  },
  {
    title: "DCA Management System",
    subtitle: "AI Case Routing Engine",
    award: "🥉 3rd Place IIT Madras (Top 15 / 2500+)",
    github: "https://github.com/jayanarayanmenonnettath2024aids/NOVACORE_FEDEX_SMART_HACKATHON",
    description: "SLA Intelligence, Smart Routing, and Workflow Automation.",
    flow: "Case Entry → AI Analysis → SLA Routing → Automated Action",
    tech: ["LangChain", "FastAPI", "AI Systems"],
    impact: "Automated routing and case resolution tracking",
  },
  {
    title: "Movie Recommendation Engine",
    subtitle: "AI Engineering Lab",
    github: "https://github.com/jayanarayanmenonnettath2024aids/MOVIE-RECOMMENDATION-SYSTEM",
    description: "Netflix-style recommendation system.",
    flow: "User History → Collaborative Filtering → UI Display",
    tech: ["Python", "Machine Learning", "Streamlit"],
    impact: "High precision personalized recommendations",
  },
  {
    title: "Smart Query Retrieval System",
    subtitle: "AI Engineering Lab",
    github: "https://github.com/jayanarayanmenonnettath2024aids/Smart-Query-Retrieval-System",
    description: "Semantic search engine over custom documents.",
    flow: "Documents → Embeddings → Semantic Search → LLM Answers",
    tech: ["FastAPI", "LLaMA", "Grok API"],
    impact: "Instant context-aware document answering",
  }
]

const AIProductShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Horizontal scroll mapping
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"])

  return (
    <section ref={containerRef} className="h-[400vh] relative bg-black">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-20">
        
        <div className="max-w-7xl mx-auto px-8 w-full mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">Systems I've Engineered</h2>
          <p className="text-muted-foreground mt-2">Horizontal scroll to explore</p>
        </div>

        <motion.div style={{ x }} className="flex gap-12 px-8 w-max">
          {projects.map((project) => (
            <div 
              key={project.title} 
              className="w-[85vw] md:w-[60vw] max-w-4xl h-[60vh] min-h-[500px] glass-card rounded-3xl p-8 md:p-12 flex flex-col justify-between relative group"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{project.title}</h3>
                    <p className="text-primary font-medium">{project.subtitle}</p>
                  </div>
                  {project.award && (
                    <div className="bg-yellow-500/20 text-yellow-300 px-4 py-2 rounded-full text-sm font-bold border border-yellow-500/30">
                      {project.award}
                    </div>
                  )}
                </div>

                <p className="text-lg text-muted-foreground mb-8 max-w-2xl">{project.description}</p>
                
                <div className="bg-black/50 border border-white/10 rounded-xl p-6 mb-8 font-mono text-sm overflow-x-auto whitespace-nowrap">
                  <div className="text-muted-foreground mb-2 text-xs uppercase tracking-widest">Architecture Flow</div>
                  <div className="text-blue-300">{project.flow}</div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 rounded-md bg-white/10 text-sm">{t}</span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3 text-green-400">
                  <Activity size={20} />
                  <span className="font-medium text-sm md:text-base">{project.impact}</span>
                </div>
                
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black rounded-lg font-bold hover:bg-gray-200 transition-colors shrink-0"
                >
                  <Code2 size={20} />
                  <span>View Repository</span>
                </a>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
export default AIProductShowcase
