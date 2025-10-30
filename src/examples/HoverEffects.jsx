import { motion } from 'framer-motion'

// EXAMPLE: Hover effects for interactive SVGs
// Use this as a reference when prompting AI:
// "Add a hover bounce effect like the HoverBounce example"

const HoverBounce = ({ children }) => {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.1,
        y: -5,
        transition: { type: "spring", stiffness: 300 }
      }}
      style={{ cursor: 'pointer' }}
    >
      {children}
    </motion.div>
  )
}

const HoverGlow = ({ children }) => {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.05,
        filter: "drop-shadow(0 0 15px rgba(255, 107, 107, 0.7))",
        transition: { duration: 0.3 }
      }}
      style={{ cursor: 'pointer' }}
    >
      {children}
    </motion.div>
  )
}

const HoverRotate = ({ children }) => {
  return (
    <motion.div
      whileHover={{ 
        rotate: 10,
        scale: 1.1,
        transition: { duration: 0.3 }
      }}
      style={{ cursor: 'pointer' }}
    >
      {children}
    </motion.div>
  )
}

// Example usage:
export const HoverExamples = () => (
  <div style={{ display: 'flex', gap: '30px', padding: '50px', justifyContent: 'center' }}>
    <HoverBounce>
      <svg width="80" height="80" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="#ff6b6b" />
        <text x="50" y="55" textAnchor="middle" fill="white" fontSize="12">Bounce</text>
      </svg>
    </HoverBounce>
    
    <HoverGlow>
      <svg width="80" height="80" viewBox="0 0 100 100">
        <star cx="50" cy="50" r="35" fill="#feca57" />
        <polygon points="50,15 58,35 80,35 64,50 72,70 50,57 28,70 36,50 20,35 42,35" fill="#feca57" />
      </svg>
    </HoverGlow>
    
    <HoverRotate>
      <svg width="80" height="80" viewBox="0 0 100 100">
        <rect x="30" y="30" width="40" height="40" fill="#6c5ce7" transform="rotate(45 50 50)" />
      </svg>
    </HoverRotate>
  </div>
)

export { HoverBounce, HoverGlow, HoverRotate }