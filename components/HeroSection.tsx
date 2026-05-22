'use client'

import { motion } from 'framer-motion'
import { Receipt, Hexagon, ListChecks, FileText } from 'lucide-react'
import Image from 'next/image'
import FloatingCard from './FloatingCard'
import Blob from './Blob'

const textVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

// Replace the ghostPills array + their render block entirely

const ghostPillsLeft = [
  { width: '175px', height: '48px', top: '52%', left: '-45px', borderRadius: '999px', delay: 0 }, // shortest — top
  { width: '200px', height: '48px', top: '64%', left: '-55px', borderRadius: '999px', delay: 0.4 }, // medium
  { width: '220px', height: '48px', top: '76%', left: '-65px', borderRadius: '999px', delay: 0.8 }, // longest — bottom
]

const ghostPillsRight = [
  { width: '260px', height: '48px', top: '6%', right: '-50px', borderRadius: '999px', delay: 0.2 },
  { width: '235px', height: '48px', top: '17%', right: '-42px', borderRadius: '999px', delay: 0.6 },
  { width: '215px', height: '48px', top: '28%', right: '-58px', borderRadius: '999px', delay: 1.0 },
]
export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">

      {/* Ghost pills — left edge */}
      {/* Ghost pills — left edge */}
      {ghostPillsLeft.map((pill, i) => (
        <motion.div
          key={`l-${i}`}
          className="absolute pointer-events-none"
          style={{
            width: pill.width,
            height: pill.height,
            top: pill.top,
            left: pill.left,
            borderRadius: pill.borderRadius,
            background: 'hsl(224 44% 80% / 0.75)',
            zIndex: 0,
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: [0, 6, -4, 0], y: [0, -8, 5, 0] }}
          transition={{
            opacity: { duration: 0.8, delay: pill.delay },
            x: { duration: 20, repeat: Infinity, ease: 'linear', delay: pill.delay },
            y: { duration: 20, repeat: Infinity, ease: 'linear', delay: pill.delay },
          }}
        />
      ))}

      {/* Ghost pills — right edge */}
      {ghostPillsRight.map((pill, i) => (
        <motion.div
          key={`r-${i}`}
          className="absolute pointer-events-none"
          style={{
            width: pill.width,
            height: pill.height,
            top: pill.top,
            right: pill.right,
            borderRadius: pill.borderRadius,
            background: 'hsl(224 44% 80% / 0.75)',
            zIndex: 0,
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: [0, -6, 4, 0], y: [0, -8, 5, 0] }}
          transition={{
            opacity: { duration: 0.8, delay: pill.delay },
            x: { duration: 20, repeat: Infinity, ease: 'linear', delay: pill.delay },
            y: { duration: 20, repeat: Infinity, ease: 'linear', delay: pill.delay },
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-10rem)]">

          {/* Left Column — Text */}
          <motion.div
            className="relative z-20"
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="font-inter font-light text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-[-0.03em] text-foreground"
              variants={itemVariants}
            >
              A single platform to{' '}
              <strong className="font-bold">manage</strong> every part of your{' '}
              <strong className="font-bold">legal work</strong>
            </motion.h1>

            <motion.p
              className="mt-6 font-inter text-lg text-muted-foreground leading-relaxed max-w-[480px]"
              variants={itemVariants}
            >
              Track matters, coordinate schedules, manage clients, centralize
              documents, and handle communication - all in one system.
            </motion.p>
          </motion.div>

          {/* Right Column — Floating Cards */}
          <div className="relative h-[500px] lg:h-[600px] flex items-center justify-center">

            {/* Background Blobs */}
            <Blob color="#D6E3F8" width="320px" height="180px" top="5%" right="-10%" delay={0} />
            <Blob color="#E2E8F0" width="260px" height="140px" top="30%" right="5%" delay={2} borderRadius="80px" />
            <Blob color="#D6E3F8" width="200px" height="200px" bottom="10%" left="10%" delay={4} borderRadius="100px" />
            <Blob color="#E2E8F0" width="280px" height="120px" bottom="25%" right="-5%" delay={1} />
            <Blob color="#D6E3F8" width="180px" height="100px" top="60%" left="-5%" delay={3} />

            {/* Floating Cards */}
            <div className="relative w-full h-full">

              {/* Billing — Upper Right */}
              <div className="absolute top-[8%] right-[10%] lg:right-[5%]">
                <FloatingCard
                  label="Billing"
                  icon={<Receipt className="w-5 h-5" />}
                  rotation={12}
                  backgroundColor="#4169E1"
                  textColor="#FFFFFF"
                  width="190px"
                  delay={0.3}
                />
              </div>

              {/* Matters — Mid Left */}
              <div className="absolute top-[28%] left-[5%] lg:left-[0%]">
                <FloatingCard
                  label="Matters"
                  icon={<Hexagon className="w-5 h-5" strokeWidth={2.5} />}
                  rotation={-8}
                  backgroundColor="#F97316"
                  textColor="#FFFFFF"
                  width="195px"
                  delay={0.5}
                />
              </div>

              {/* Portal Card — Center Right */}
              <div className="absolute top-[42%] right-[5%] lg:right-[0%]">
                <FloatingCard rotation={-2} delay={0.7} variant="portal">
                  <div className="flex items-center gap-3 pl-2">
                    <Image
                      src="/avatar-john.jpg"
                      alt="John Doe"
                      width={40}
                      height={40}
                      className="rounded-full object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-inter font-medium text-sm text-foreground truncate">
                        John Doe - Portal
                      </p>
                      <p className="font-inter text-xs text-muted-foreground truncate">
                        Hey!
                      </p>
                      <p className="font-inter text-[11px] text-muted-foreground/70 mt-0.5">
                        MAT-2233 · 2h ago
                      </p>
                    </div>
                  </div>
                </FloatingCard>
              </div>

              {/* Tasks — Bottom Center */}
              <div className="absolute bottom-[22%] left-[15%] lg:left-[10%]">
                <FloatingCard
                  label="Tasks"
                  icon={<ListChecks className="w-5 h-5" />}
                  rotation={4}
                  backgroundColor="#5B21B6"
                  textColor="#F97316"
                  width="185px"
                  delay={0.9}
                />
              </div>

              {/* Documents — Bottom Right */}
              <div className="absolute bottom-[8%] right-[8%] lg:right-[3%]">
                <FloatingCard
                  label="Documents"
                  icon={<FileText className="w-5 h-5" />}
                  rotation={-6}
                  backgroundColor="#5B21B6"
                  textColor="#F97316"
                  width="225px"
                  delay={1.1}
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}