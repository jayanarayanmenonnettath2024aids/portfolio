import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Terminal } from 'lucide-react'

const BootLoader = () => {
  const [logs, setLogs] = useState<string[]>([])
  
  const bootSequence = [
    "Initializing Jay AI Core...",
    "Loading Neural Networks...",
    "Connecting to LLM Endpoints...",
    "Mounting Portfolio Modules...",
    "Booting Interactive Environment...",
    "System Ready."
  ]

  useEffect(() => {
    let currentIndex = 0
    
    const interval = setInterval(() => {
      if (currentIndex < bootSequence.length) {
        setLogs(prev => [...prev, bootSequence[currentIndex]])
        currentIndex++
      } else {
        clearInterval(interval)
      }
    }, 500) // Each log takes 500ms

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div 
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black opacity-50" />
      
      <div className="relative z-10 max-w-2xl w-full p-8 font-mono text-sm sm:text-base">
        <div className="flex items-center gap-3 mb-6 text-primary">
          <Terminal size={24} />
          <h1 className="text-xl tracking-widest uppercase">Boot Sequence</h1>
        </div>
        
        <div className="space-y-3">
          {logs.map((log, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <span className="text-muted-foreground">[{new Date().toISOString().substring(11, 23)}]</span>
              <span className={index === bootSequence.length - 1 ? "text-green-400" : "text-blue-300"}>
                {log}
              </span>
            </motion.div>
          ))}
          
          {logs.length < bootSequence.length && (
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-3 h-5 bg-primary mt-2"
            />
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default BootLoader
