import { motion } from 'framer-motion'
import { Trophy, Medal, Award } from 'lucide-react'

const achievements = [
  {
    title: "Winner",
    event: "Rathinam Codethon",
    prize: "₹15,000",
    icon: Trophy,
    color: "text-yellow-400",
    border: "border-yellow-400/30",
    bg: "bg-yellow-400/10"
  },
  {
    title: "3rd Place",
    event: "TN IMPACT Hackathon",
    org: "Government of Tamil Nadu",
    prize: "₹50,000",
    icon: Medal,
    color: "text-amber-600",
    border: "border-amber-600/30",
    bg: "bg-amber-600/10"
  },
  {
    title: "3rd Place",
    event: "FedEx Smart Hackathon",
    org: "IIT Madras",
    prize: "₹20,000",
    icon: Medal,
    color: "text-amber-600",
    border: "border-amber-600/30",
    bg: "bg-amber-600/10"
  },
  {
    title: "3rd Place",
    event: "TechSprint Dimension X",
    prize: "₹5,000",
    icon: Medal,
    color: "text-amber-600",
    border: "border-amber-600/30",
    bg: "bg-amber-600/10"
  },
  {
    title: "Finalist (Top 5%)",
    event: "Mumbai Hacks",
    icon: Award,
    color: "text-blue-400",
    border: "border-blue-400/30",
    bg: "bg-blue-400/10"
  },
  {
    title: "Finalist",
    event: "India Innovates",
    icon: Award,
    color: "text-blue-400",
    border: "border-blue-400/30",
    bg: "bg-blue-400/10"
  }
]

const AchievementHall = () => {
  return (
    <section className="py-20 relative z-10 bg-black/60">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-4">
            <Trophy className="text-primary" size={40} />
            Achievement Hall
          </h2>
          <p className="text-muted-foreground">Innovation under pressure.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, i) => {
            const Icon = ach.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className={`glass-card p-8 rounded-2xl border-t-2 relative overflow-hidden group ${ach.border}`}
              >
                {/* Spotlight effect */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-700 ${ach.bg}`} />
                
                <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center ${ach.bg} ${ach.color}`}>
                  <Icon size={24} />
                </div>
                
                <h3 className="text-2xl font-bold mb-1">{ach.title}</h3>
                <p className="text-foreground font-medium mb-1">{ach.event}</p>
                {ach.org && <p className="text-sm text-muted-foreground mb-4">{ach.org}</p>}
                
                {ach.prize && (
                  <div className="mt-4 inline-block px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-sm font-bold border border-green-500/20">
                    {ach.prize}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
export default AchievementHall
