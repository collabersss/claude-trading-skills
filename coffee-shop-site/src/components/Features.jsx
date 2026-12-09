import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Award, Flame, Sparkles, Armchair } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { features } from '../data/content'

const icons = { Award, Flame, Sparkles, Armchair }

export default function Features() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-espresso py-24 text-milk sm:py-32" aria-labelledby="features-title">
      <motion.div style={{ y: bgY }} className="absolute inset-[-15%_0] opacity-[0.22]">
        <img src="images/beans.webp" alt="" className="h-full w-full object-cover" loading="lazy" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/80 to-espresso" />

      <div className="container-site relative">
        <SectionHeading
          eyebrow="Почему Krona"
          title={<span id="features-title">Четыре вещи, в которых мы не идём на компромисс</span>}
          light
        />
        <div className="grid gap-px overflow-hidden rounded-[32px] bg-milk/10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = icons[f.icon]
            return (
              <Reveal key={f.title} delay={i * 0.08} className="group relative bg-espresso/90 p-8 transition-colors duration-500 hover:bg-coffee/40 sm:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sand/30 text-sand transition-all duration-500 group-hover:rotate-6 group-hover:border-sand group-hover:bg-sand group-hover:text-espresso">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-8 font-display text-[28px] font-medium leading-tight">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-milk/65">{f.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
