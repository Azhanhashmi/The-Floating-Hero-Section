'use client'

import { motion } from 'framer-motion'
import { type ReactNode } from 'react'

interface FloatingCardProps {
  label?: string
  icon?: ReactNode
  rotation?: number
  backgroundColor?: string
  textColor?: string
  width?: string
  delay?: number
  variant?: 'default' | 'portal'
  className?: string
  children?: ReactNode
}

export default function FloatingCard({
  label,
  icon,
  rotation = 0,
  backgroundColor = '#4169E1',
  textColor = '#FFFFFF',
  width = '200px',
  delay = 0,
  variant = 'default',
  className = '',
  children,
}: FloatingCardProps) {
  const floatDuration = 4 + Math.random() * 2

  if (variant === 'portal') {
    return (
      <motion.div
        className={`relative z-10 ${className}`}
        style={{ transformOrigin: 'center center' }}
        initial={{ opacity: 0, x: 50 }}
        animate={{
          opacity: 1,
          x: 0,
          y: [0, -10, 0],
          rotate: [rotation - 1, rotation + 1, rotation - 1],
        }}
        transition={{
          opacity: { duration: 0.8, delay },
          x: { duration: 0.8, delay, type: 'spring', stiffness: 100 },
          y: {
            duration: floatDuration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          },
          rotate: {
            duration: floatDuration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          },
        }}
        whileHover={{ scale: 1.05, rotate: 0 }}
      >
        <div
          className="rounded-2xl p-4 flex items-center gap-3 transition-shadow duration-300"
          style={{
            backgroundColor: '#E8EDF5',
            width: '280px',
            transform: `rotate(${rotation}deg)`,
            /* Gray shadow matching reference image */
            boxShadow: '0 12px 40px rgba(100, 116, 139, 0.25), 0 4px 16px rgba(100, 116, 139, 0.15)',
          }}
        >
          {/* Left accent border */}
          <div
            className="absolute left-0 top-3 bottom-3 w-1 rounded-full"
            style={{ backgroundColor: '#F97316' }}
          />
          {children}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className={`relative z-10 ${className}`}
      style={{ transformOrigin: 'center center' }}
      initial={{ opacity: 0, x: 50 }}
      animate={{
        opacity: 1,
        x: 0,
        y: [0, -12, 0],
        rotate: [rotation - 1, rotation + 1, rotation - 1],
      }}
      transition={{
        opacity: { duration: 0.8, delay },
        x: { duration: 0.8, delay, type: 'spring', stiffness: 100 },
        y: {
          duration: floatDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        },
        rotate: {
          duration: floatDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        },
      }}
      whileHover={{ scale: 1.05, rotate: 0 }}
    >
      <div
        className="rounded-full flex items-center gap-3 px-6 py-4 will-change-transform transition-shadow duration-300"
        style={{
          backgroundColor,
          color: textColor,
          width,
          transform: `rotate(${rotation}deg)`,
          /* Gray shadow matching reference image */
          boxShadow: '0 12px 40px rgba(100, 116, 139, 0.30), 0 4px 16px rgba(100, 116, 139, 0.18)',
        }}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {label && (
          <span className="font-inter font-semibold text-lg whitespace-nowrap">
            {label}
          </span>
        )}
      </div>
    </motion.div>
  )
}
