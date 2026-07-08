import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BootLoader from '@/components/layout/BootLoader'
import CustomCursor from '@/components/layout/CustomCursor'
import Hero from '@/components/sections/Hero'
import ImpactDashboard from '@/components/sections/ImpactDashboard'
import InteractiveStory from '@/components/sections/InteractiveStory'
import SkillUniverse from '@/components/sections/SkillUniverse'
import AIProductShowcase from '@/components/sections/AIProductShowcase'
import ExperienceTimeline from '@/components/sections/ExperienceTimeline'
import AchievementHall from '@/components/sections/AchievementHall'
import GithubDashboard from '@/components/sections/GithubDashboard'
import JayAIAssistant from '@/components/JayAIAssistant'
import { CommandPalette } from '@/components/layout/CommandPalette'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate AI system boot
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <CustomCursor />
      <CommandPalette />
      
      <AnimatePresence mode="wait">
        {loading ? (
          <BootLoader key="bootloader" />
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="flex flex-col w-full relative z-10"
          >
            {/* Background elements */}
            <div className="fixed inset-0 pointer-events-none z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background"></div>
            
            <Hero />
            <ImpactDashboard />
            <InteractiveStory />
            <SkillUniverse />
            <AIProductShowcase />
            <ExperienceTimeline />
            <AchievementHall />
            <GithubDashboard />
            
            <JayAIAssistant />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
