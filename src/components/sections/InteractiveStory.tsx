import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const InteractiveStory = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // We can use scrollYProgress to drive animations of the chapters
  
  return (
    <section ref={containerRef} className="relative z-10 bg-background pb-20">
      
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pointer-events-none">
        {/* Background elements driven by scroll */}
        <motion.div 
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"
          style={{ 
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.8, 0.2]),
            scale: useTransform(scrollYProgress, [0, 1], [1, 1.5])
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-8 relative z-10 -mt-[100vh] pt-[50vh]">
        <div className="text-center mb-32">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">The Journey of an AI Builder</h2>
          <p className="text-xl text-muted-foreground">From Code to Intelligent Systems.</p>
        </div>

        <div className="space-y-[30vh]">
          {/* Chapter 01 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-20%" }}
            className="glass-card p-10 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-sm font-mono text-primary mb-2 tracking-widest">CHAPTER 01</h3>
            <h4 className="text-3xl font-bold mb-6">Foundation of an Engineer</h4>
            
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-2">
                <div className="text-lg font-semibold">B.Tech AI & Data Science</div>
                <div className="text-muted-foreground">Sri Eshwar College of Engineering</div>
                <div className="text-primary font-mono mt-2">CGPA: 7.9</div>
              </div>
              
              <div className="hidden md:flex items-center justify-center">
                <div className="h-full w-px bg-white/20 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-4 border-background bg-primary flex items-center justify-center text-xs font-bold text-background">
                    ×
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-lg font-semibold">BS Data Science & Programming</div>
                <div className="text-muted-foreground">IIT Madras</div>
                <div className="text-primary font-mono mt-2">CGPA: 7.36</div>
              </div>
            </div>
            
            <div className="mt-8 flex flex-wrap gap-2">
              {['AI', 'Data Science', 'Software Engineering', 'Product Thinking'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-sm border border-white/10">{tag}</span>
              ))}
            </div>
          </motion.div>

          {/* Chapter 02 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-20%" }}
            className="glass-card p-10 rounded-3xl relative overflow-hidden"
          >
             <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
            <h3 className="text-sm font-mono text-primary mb-2 tracking-widest">CHAPTER 02</h3>
            <h4 className="text-3xl font-bold mb-6">From Code → Intelligent Systems</h4>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
              {['Programming', 'Full Stack', 'ML Systems', 'AI Products'].map((step, i) => (
                <div key={step} className="flex flex-col items-center gap-4 w-full">
                  <div className="w-16 h-16 rounded-full glass flex items-center justify-center font-bold text-primary border-primary/20">
                    0{i+1}
                  </div>
                  <div className="font-medium text-sm">{step}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Chapter 04 (Leadership) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-20%" }}
            className="glass-card p-10 rounded-3xl relative overflow-hidden mb-[20vh]"
          >
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />
            <h3 className="text-sm font-mono text-primary mb-2 tracking-widest">CHAPTER 03</h3>
            <h4 className="text-3xl font-bold mb-6">Leading Beyond Technology</h4>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass p-6 rounded-2xl">
                <h5 className="font-bold text-xl mb-1">President</h5>
                <p className="text-primary text-sm mb-4">MediaMax, SECE</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Creative Technology Leadership</li>
                  <li>• Brand Strategy & Digital Transformation</li>
                  <li>• Team Management across Design, Media & Ops</li>
                </ul>
              </div>
              
              <div className="glass p-6 rounded-2xl">
                <h5 className="font-bold text-xl mb-1">Co-Lead</h5>
                <p className="text-primary text-sm mb-4">SECE Model United Nations</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Large scale event execution</li>
                  <li>• 300+ participant ecosystem managed</li>
                  <li>• Operations leadership & IITM Collaboration</li>
                </ul>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
export default InteractiveStory
