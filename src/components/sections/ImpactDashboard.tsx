import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const AnimatedCounter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const duration = 2000 // 2 seconds
      const increment = value / (duration / 16) // 60fps

      const timer = setInterval(() => {
        start += increment
        if (start >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
      
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

const ImpactDashboard = () => {
  const stats = [
    { label: "Hackathon Winnings (₹)", value: 90000, suffix: "+" },
    { label: "Hackathon Achievements", value: 6, suffix: "+" },
    { label: "SkillRack Problems", value: 1000, suffix: "+" },
    { label: "LeetCode Problems", value: 250, suffix: "+" },
    { label: "Businesses Impacted", value: 100, suffix: "+" },
    { label: "Users Reached", value: 500, suffix: "+" },
  ]

  return (
    <section className="py-20 relative z-10 border-t border-white/10 bg-black/40">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Impact Dashboard</h2>
          <p className="text-muted-foreground">Quantifying the scale of engineered systems.</p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-2xl text-center group hover:border-primary/50 transition-colors"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-3 bg-clip-text text-transparent bg-gradient-to-br from-primary to-purple-500">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
           <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl flex items-center justify-between"
            >
              <div>
                <h4 className="font-bold text-lg">SECE</h4>
                <p className="text-sm text-muted-foreground">B.Tech AI & Data Science</p>
              </div>
              <div className="text-2xl font-bold text-primary">
                7.9 <span className="text-sm text-muted-foreground">/ 10</span>
              </div>
           </motion.div>
           <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl flex items-center justify-between"
            >
              <div>
                <h4 className="font-bold text-lg">IIT Madras BS</h4>
                <p className="text-sm text-muted-foreground">Data Science & Programming</p>
              </div>
              <div className="text-2xl font-bold text-primary">
                7.36 <span className="text-sm text-muted-foreground">/ 10</span>
              </div>
           </motion.div>
        </div>
      </div>
    </section>
  )
}
export default ImpactDashboard
