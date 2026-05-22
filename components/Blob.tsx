'use client'

import { motion } from 'framer-motion'

interface BlobProps {
  color?: string
  width?: string
  height?: string
  top?: string
  left?: string
  right?: string
  bottom?: string
  delay?: number
  borderRadius?: string
}

export default function Blob({
  color = '#D6E3F8',
  width = '300px',
  height = '160px',
  top,
  left,
  right,
  bottom,
  delay = 0,
  borderRadius = '60px',
}: BlobProps) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        background: color,
        borderRadius,
        filter: 'blur(80px)',
        width,
        height,
        top,
        left,
        right,
        bottom,
        zIndex: 0,
      }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.5, 0.7, 0.5],
        x: [0, 20, -10, 0],
        y: [0, -15, 10, 0],
      }}
      transition={{
        opacity: { duration: 2, delay: delay + 1 },
        x: {
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
          delay,
        },
        y: {
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
          delay,
        },
      }}
    />
  )
}
