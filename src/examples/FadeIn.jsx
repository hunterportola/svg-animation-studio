import { motion } from 'framer-motion'

// EXAMPLE: Simple fade in animation
// Use this as a reference when prompting AI:
// "Make my SVG fade in like the FadeIn example"

const FadeIn = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {children}
    </motion.div>
  )
}

// Example usage with an SVG:
export const FadeInExample = () => (
  <FadeIn>
    <svg width="100" height="100" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="40" fill="#ff6b6b" />
    </svg>
  </FadeIn>
)

export default FadeIn