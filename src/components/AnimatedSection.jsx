import { motion, useReducedMotion } from 'framer-motion'

export default function AnimatedSection({ children, className = '', delay = 0, direction = 'up', distance = 28, as = 'div' }) {
  const reduce = useReducedMotion()
  const Comp = motion[as] || motion.div
  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }
  const from = {
    opacity: 0,
    y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
    x: direction === 'left' ? distance : direction === 'right' ? -distance : 0,
  }
  return (
    <Comp
      className={className}
      initial={from}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}
