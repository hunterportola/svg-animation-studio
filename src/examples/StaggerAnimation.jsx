import { motion } from 'framer-motion'

// EXAMPLE: Stagger animations for multiple elements
// Use this as a reference when prompting AI:
// "Make my 5 icons appear one after another with a stagger effect"

const StaggerContainer = ({ children }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay between each child animation
        delayChildren: 0.1    // Initial delay before starting
      }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', gap: '20px' }}
    >
      {children}
    </motion.div>
  )
}

const StaggerChild = ({ children }) => {
  const childVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div variants={childVariants}>
      {children}
    </motion.div>
  )
}

// Example usage:
export const StaggerExample = () => {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#feca57', '#6c5ce7']
  
  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h3>Stagger Animation Example</h3>
      <StaggerContainer>
        {colors.map((color, index) => (
          <StaggerChild key={index}>
            <svg width="60" height="60" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="35" fill={color} />
              <text x="50" y="55" textAnchor="middle" fill="white" fontSize="20">
                {index + 1}
              </text>
            </svg>
          </StaggerChild>
        ))}
      </StaggerContainer>
    </div>
  )
}

export { StaggerContainer, StaggerChild }