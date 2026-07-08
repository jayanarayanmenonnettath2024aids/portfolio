import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Terminal, Code, Award, Briefcase, FileText } from 'lucide-react'

export const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsOpen((open) => !open)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const actions = [
    { id: 'projects', label: 'View AI Systems', icon: Code },
    { id: 'skills', label: 'Explore Skill Universe', icon: Terminal },
    { id: 'achievements', label: 'Achievement Hall', icon: Award },
    { id: 'experience', label: 'Professional Timeline', icon: Briefcase },
    { id: 'resume', label: 'Download Resume', icon: FileText },
  ]

  const filteredActions = actions.filter(a => a.label.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      {/* Keyboard Hint */}
      <div className="fixed top-8 right-8 z-40 hidden md:flex items-center gap-2 text-sm text-muted-foreground bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
        <Search size={14} />
        <span>Search</span>
        <kbd className="px-2 py-0.5 bg-white/10 rounded font-mono text-xs text-foreground">CTRL+K</kbd>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[20vh] px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="relative w-full max-w-xl bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center px-4 py-4 border-b border-white/10 text-foreground">
                <Search size={20} className="text-muted-foreground mr-3" />
                <input
                  type="text"
                  placeholder="Type a command or search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-lg"
                  autoFocus
                />
              </div>
              
              <div className="p-2 max-h-80 overflow-y-auto">
                <div className="px-2 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Suggestions
                </div>
                {filteredActions.map(action => {
                  const Icon = action.icon
                  return (
                    <button
                      key={action.id}
                      onClick={() => {
                        setIsOpen(false)
                        // In a real app, this would smooth scroll or navigate
                      }}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-primary/20 hover:text-primary transition-colors text-left text-foreground/80 group"
                    >
                      <Icon size={18} className="group-hover:text-primary" />
                      <span>{action.label}</span>
                    </button>
                  )
                })}
                {filteredActions.length === 0 && (
                  <div className="px-3 py-8 text-center text-muted-foreground">
                    No results found.
                  </div>
                )}
              </div>
              
              <div className="bg-white/5 px-4 py-3 border-t border-white/10 text-xs text-muted-foreground flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-white/10 rounded font-mono">↑</kbd>
                  <kbd className="px-1.5 py-0.5 bg-white/10 rounded font-mono">↓</kbd>
                  to navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-white/10 rounded font-mono">↵</kbd>
                  to select
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
