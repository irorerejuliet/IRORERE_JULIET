'use client'

import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@/animations/commonAnimations'

export function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section heading */}
          <motion.div variants={fadeInUp} className="mb-16">
            <span className="text-accent text-sm font-mono font-semibold tracking-widest uppercase">ABOUT ME</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-2">
              A tester who <span className="text-accent">reads the code</span>
            </h2>
          </motion.div>

          {/* Main bio */}
          <motion.div variants={fadeInUp} className="max-w-3xl ">
            <p className="text-lg sm:text-xl text-foreground/80 leading-relaxed mb-6">
              I&apos;m a QA Engineer with a Banking &amp; Finance degree and over 3 years as a frontend developer. When I find a bug, I don&apos;t stop at &quot;it&apos;s broken.&quot; I open DevTools, check the network request and the API response, and give developers a clear report they can act on.
            </p>
            <p className="text-lg sm:text-xl text-foreground/80 leading-relaxed mb-6">
              I do manual, exploratory and regression testing on web apps, test APIs with Postman, and write bug reports in Jira with steps, expected vs actual results and evidence. I grew from frontend intern to QA Engineer at the same company.
            </p>
            <p className="text-lg sm:text-xl text-foreground/80 leading-relaxed">
              I&apos;m adding Playwright with TypeScript to my toolkit, starting with automating the flows I already test by hand. I&apos;m looking for QA roles in fintech and banking.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
