import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Leaf } from 'lucide-react'
import Reveal from './ui/Reveal'
import { about } from '../data/content'

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ySmall = useTransform(scrollYProgress, [0, 1], [60, -60])
  const [main, pour, bar] = about.images

  return (
    <section id="about" ref={ref} className="section bg-white">
      <div className="container-site grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="relative pb-16 pr-10 sm:pr-24">
          <Reveal>
            <div className="overflow-hidden rounded-[32px] shadow-soft">
              <img src={main} alt="Светлый зал кофейни с растениями" loading="lazy"
                   className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-out hover:scale-105" />
            </div>
          </Reveal>
          <motion.div style={{ y: ySmall }} className="absolute -right-0 bottom-0 w-[46%] overflow-hidden rounded-[28px] border-[6px] border-white shadow-soft">
            <img src={pour} alt="Бариста заваривает фильтр-кофе" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </motion.div>
          <Reveal delay={0.2} className="absolute -left-3 top-8 rounded-2xl bg-espresso px-5 py-4 text-milk shadow-soft sm:-left-8">
            <p className="font-display text-4xl font-semibold leading-none">2019</p>
            <p className="mt-1 text-[13px] text-milk/70">год первой обжарки</p>
          </Reveal>
        </div>

        <div>
          <Reveal><p className="eyebrow">О нас</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-[56px]">{about.title}</h2>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.05}>
              <p className="mt-6 text-[17px] leading-relaxed text-espresso/70">{p}</p>
            </Reveal>
          ))}

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {about.principles.map((pr, i) => (
              <Reveal key={pr.title} delay={0.15 + i * 0.08}
                      className="group rounded-3xl border border-espresso/10 bg-milk/60 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-coffee/30 hover:bg-milk">
                <Leaf className="h-5 w-5 text-coffee transition-transform duration-500 group-hover:rotate-12" strokeWidth={1.7} />
                <h3 className="mt-4 font-semibold">{pr.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso/60">{pr.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-10 flex items-center gap-5">
            <img src={bar} alt="Барная стойка Krona" loading="lazy" className="h-16 w-16 flex-none rounded-full object-cover" />
            <blockquote className="font-display text-xl italic leading-snug text-espresso/85 sm:text-2xl">
              «Хорошая чашка кофе — это повод замедлиться»
              <footer className="mt-1 font-sans text-sm not-italic text-espresso/50">Алексей Морозов, основатель и обжарщик</footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
