import { motion } from "framer-motion"

// EXAMPLE: SVG Path Drawing Animation
// Use this as a reference when prompting AI:
// "Create a path drawing animation like the PathDrawing example"
// "Make my SVG paths draw themselves in sequence"

const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i) => {
        const delay = i * 1
        return {
            pathLength: 1,
            opacity: 1,
            transition: {
                pathLength: { delay, type: "spring", duration: 3, bounce: 0 },
                opacity: { delay, duration: 0.01 },
            },
        }
    },
}

const PortolaLogoAnimation = () => {
    return (
        <motion.svg
            width="397"
            height="599"
            viewBox="0 0 397 599"
            initial="hidden"
            animate="visible"
            style={{ maxWidth: "200px" }}
        >
            <motion.path
                d="M261,464.5V192.5v3.55c0-32.2,26.42-58.3,59-58.3s59,26.1,59,58.3"
                stroke="#000000"
                strokeWidth={24}
                strokeLinecap="round"
                strokeMiterlimit={10}
                fill="none"
                variants={draw}
                custom={4}
            />
            <motion.path
                d="M188,495.5V183.5l-.09,10.81c0-51.87,42.78-93.92,95.55-93.92s95.55,42.05,95.55,93.92"
                stroke="#000000"
                strokeWidth={24}
                strokeLinecap="round"
                strokeMiterlimit={10}
                fill="none"
                variants={draw}
                custom={4}
            />
            <motion.path
                d="M105,535.5V182.5v11.05c0-75.71,61.2-136.57,136.91-136.57s137.09,61.38,137.09,137.09"
                stroke="#000000"
                strokeWidth={24}
                strokeLinecap="round"
                strokeMiterlimit={10}
                fill="none"
                variants={draw}
                custom={4}
            />
            <motion.path
                d="M18,582.5V194.5l.04,2.48C18.04,97.3,98.84,16.5,198.52,16.5s180.48,80.8,180.48,180.48"
                stroke="#000000"
                strokeWidth={24}
                strokeLinecap="round"
                strokeMiterlimit={10}
                fill="none"
                variants={draw}
                custom={4}
            />
            <motion.polyline
                points="379 193.5 379 581.5 379 582.5 6.02 582.53 18 582.5 261 464.5 378 464.5"
                stroke="#000000"
                strokeWidth={24}
                strokeLinecap="round"
                strokeMiterlimit={10}
                fill="none"
                variants={draw}
                custom={1}
            />
        </motion.svg>
    )
}

// Simple path drawing component that can be reused
const PathDrawing = ({ children, delay = 0 }) => {
    const pathVariants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                pathLength: { delay, type: "spring", duration: 2, bounce: 0 },
                opacity: { delay, duration: 0.01 },
            },
        }
    }

    return (
        <motion.g
            initial="hidden"
            animate="visible"
            variants={pathVariants}
        >
            {children}
        </motion.g>
    )
}

// Example with a simple drawing
export const SimplePathExample = () => (
    <div style={{ textAlign: 'center', padding: '20px' }}>
        <h3>Simple Path Drawing</h3>
        <svg width="200" height="200" viewBox="0 0 200 200">
            <PathDrawing delay={0}>
                <path
                    d="M50 150 Q 100 50 150 150"
                    stroke="#ff6b6b"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                />
            </PathDrawing>
        </svg>
    </div>
)

export { PortolaLogoAnimation, PathDrawing }
export default PortolaLogoAnimation