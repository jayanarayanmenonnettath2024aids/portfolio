import { motion } from 'framer-motion'
import { Terminal } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei'

// Simple 3D background component
const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
      
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1.5, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#3b82f6"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
      </Float>
      
      {/* Orbital particles */}
      {Array.from({ length: 30 }).map((_, i) => {
        const radius = 3 + Math.random() * 2
        const angle = (i / 30) * Math.PI * 2
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = (Math.random() - 0.5) * 4
        return (
          <Float key={i} speed={1 + Math.random()} rotationIntensity={2} floatIntensity={1}>
            <mesh position={[x, y, z]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshBasicMaterial color="#a78bfa" />
            </mesh>
          </Float>
        )
      })}
      
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </>
  )
}

const Hero = () => {
  return (
    <section className="min-h-[100vh] flex items-center justify-center relative px-8 py-20">
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <Scene />
        </Canvas>
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium backdrop-blur-sm"
          >
            <Terminal size={16} />
            <span>AI & Data Science Engineer</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]"
          >
            Jayanarayan <br />
            <span className="text-gradient">Menon Nettath</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-muted-foreground max-w-lg space-y-2"
          >
            <p>Building Intelligent Systems That Solve Real Problems.</p>
            <div className="flex flex-wrap gap-2 text-sm mt-4">
              {['Python', 'React', 'FastAPI', 'Machine Learning', 'LLMs', 'PostgreSQL'].map(tech => (
                <span key={tech} className="px-2 py-1 rounded-md bg-white/5 border border-white/10">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(var(--primary),0.3)] hover:shadow-[0_0_30px_rgba(var(--primary),0.5)]">
              Explore My Work
            </button>
            <button className="px-8 py-4 rounded-lg glass text-foreground font-semibold hover:bg-white/10 transition-colors">
              Connect
            </button>
          </motion.div>
        </div>

        {/* The 3D Canvas covers the background, so this side is kept for balance or additional graphic */}
        <div className="hidden lg:block relative z-10 h-[500px]">
          {/* We could put specific holographic UI cards here */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 glass-card p-6 rounded-2xl"
          >
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/10">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                JN
              </div>
              <div>
                <h3 className="font-bold">System Status</h3>
                <p className="text-xs text-green-400">All Nodes Online</p>
              </div>
            </div>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Neural Networks</span>
                <span className="text-foreground">Optimized</span>
              </div>
              <div className="flex justify-between">
                <span>API Latency</span>
                <span className="text-foreground">12ms</span>
              </div>
              <div className="flex justify-between">
                <span>Projects Shipped</span>
                <span className="text-foreground">6+</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}

export default Hero
