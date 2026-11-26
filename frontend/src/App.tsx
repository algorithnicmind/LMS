import { motion } from 'framer-motion'

const lineVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

export default function App() {
  return (
    <section className="landing-hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <motion.span
            className="hero-line"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          >
            Learn
          </motion.span>
          <motion.span
            className="hero-line"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          >
            anything.
          </motion.span>
        </h1>
        <motion.div
          className="hero-sub"
          variants={lineVariants}
          initial="hidden"
          animate="visible"
        >
          The learning management platform built for students and instructors.
        </motion.div>
        <motion.div
          className="hero-cta"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <a href="#" className="btn btn-primary">
            Get started
          </a>
          <a href="#" className="btn btn-secondary">
            Explore courses
          </a>
        </motion.div>
      </div>
    </section>
  )
}
