import { motion } from 'framer-motion'

// EXAMPLE: Scale/Zoom animations
// Use this as a reference when prompting AI:
// "Make my logo scale up from small to full size"

const ScaleIn = ({ children }) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        duration: 0.8, 
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }}
    >
      {children}
    </motion.div>
  )
}

const PulseAnimation = ({ children }) => {
  return (
    <motion.div
      animate={{
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {children}
    </motion.div>
  )
}

const PopIn = ({ children }) => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20 
      }}
    >
      {children}
    </motion.div>
  )
}

// Example usage:
export const ScaleExamples = () => (
  <div style={{ display: 'flex', gap: '40px', padding: '50px', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ textAlign: 'center' }}>
      <p>Scale In</p>
      <ScaleIn>
        <svg width="80" height="80" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="#ff6b6b" />
        </svg>
      </ScaleIn>
    </div>
    
    <div style={{ textAlign: 'center' }}>
      <p>Pulse (Repeating)</p>
      <PulseAnimation>
        <svg width="80" height="80" viewBox="0 0 100 100">
          <polygon points="50,10 90,90 10,90" fill="#4ecdc4" />
        </svg>
      </PulseAnimation>
    </div>
    
    <div style={{ textAlign: 'center' }}>
      <p>Pop In</p>
      <PopIn>
        <svg width="80" height="80" viewBox="0 0 100 100">
          <rect x="20" y="20" width="60" height="60" fill="#45b7d1" rx="10" />
        </svg>
      </PopIn>
    </div>
  </div>
)

export { ScaleIn, PulseAnimation, PopIn }