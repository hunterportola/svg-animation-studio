import { motion } from 'framer-motion'

// EXAMPLE: Slide in from different directions
// Use this as a reference when prompting AI:
// "Make my SVG slide in from the left like the SlideIn example"

const SlideInLeft = ({ children }) => {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {children}
    </motion.div>
  )
}

const SlideInRight = ({ children }) => {
  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {children}
    </motion.div>
  )
}

const SlideInUp = ({ children }) => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {children}
    </motion.div>
  )
}

// Example usage:
export const SlideExamples = () => (
  <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
    <SlideInLeft>
      <svg width="80" height="80" viewBox="0 0 100 100">
        <rect x="10" y="10" width="80" height="80" fill="#4ecdc4" />
      </svg>
    </SlideInLeft>
    
    <SlideInRight>
      <svg width="80" height="80" viewBox="0 0 100 100">
        <polygon points="50,10 90,90 10,90" fill="#45b7d1" />
      </svg>
    </SlideInRight>
    
    <SlideInUp>
      <svg width="80" height="80" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="#f9ca24" />
      </svg>
    </SlideInUp>
  </div>
)

export { SlideInLeft, SlideInRight, SlideInUp }