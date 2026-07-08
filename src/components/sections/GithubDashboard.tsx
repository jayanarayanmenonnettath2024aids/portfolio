import { motion } from 'framer-motion'
import { Activity, Code2, GitCommit, Target } from 'lucide-react'

const GithubDashboard = () => {
  return (
    <section className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-12">
          <Activity size={40} className="text-primary" />
          <h2 className="text-4xl font-bold">Developer Command Center</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main GitHub Stats */}
          <div className="lg:col-span-2 glass-card p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <GitCommit size={20} className="text-primary" />
              Open Source Activity
            </h3>
            
            {/* Simulated Contribution Graph */}
            <div className="flex gap-1 overflow-x-auto pb-4">
              {Array.from({ length: 52 }).map((_, week) => (
                <div key={week} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }).map((_, day) => {
                    const intensity = Math.random()
                    let color = "bg-white/5" // empty
                    if (intensity > 0.9) color = "bg-primary"
                    else if (intensity > 0.7) color = "bg-primary/80"
                    else if (intensity > 0.5) color = "bg-primary/50"
                    else if (intensity > 0.3) color = "bg-primary/30"
                    
                    return (
                      <div 
                        key={day} 
                        className={`w-3 h-3 rounded-sm ${color} transition-colors hover:ring-2 hover:ring-white`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
            
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/5 p-4 rounded-xl">
                <div className="text-sm text-muted-foreground mb-1">Repositories</div>
                <div className="text-2xl font-bold">45+</div>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <div className="text-sm text-muted-foreground mb-1">Total Commits</div>
                <div className="text-2xl font-bold">1,200+</div>
              </div>
            </div>
          </div>

          {/* Coding Platforms */}
          <div className="space-y-6">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 rounded-3xl"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Code2 size={20} className="text-yellow-500" />
                LeetCode
              </h3>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-4xl font-bold text-foreground">250+</div>
                  <div className="text-sm text-muted-foreground">Problems Solved</div>
                </div>
                {/* Mini pie chart representation */}
                <div className="w-16 h-16 rounded-full border-4 border-yellow-500/20 border-t-yellow-500 border-r-yellow-500 rotate-45" />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 rounded-3xl"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Target size={20} className="text-green-500" />
                SkillRack
              </h3>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-4xl font-bold text-foreground">1000+</div>
                  <div className="text-sm text-muted-foreground">Problems Solved</div>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-green-500/20 border-t-green-500 border-r-green-500 border-b-green-500 -rotate-45" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default GithubDashboard
