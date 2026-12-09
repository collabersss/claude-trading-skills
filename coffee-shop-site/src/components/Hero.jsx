import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, MapPin, Coffee } from 'lucide-react'
import { hero } from '../data/content'

const ease = [0.22, 1, 0.36, 1]
const words = hero.title.split(' ')

/** Вращающаяся круглая надпись-печать. */
function Stamp() {
  const text = 'specialty coffee · roasted in moscow · '
  return (
    <motion.svg viewBox="0 0 120 120" className="h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} aria-hidden="true">
      <defs><path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
      <text fontSize="10.2" fontWeight="600" letterSpacing="1.6" fill="#29211D" fontFamily="Manrope">
        <textPath href="#circle">{text.toUpperCase()}</textPath>
      </text>
    </motion.svg>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // параллакс: фото внутри арки движется медленнее, чем страница
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18])
  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* мягкое тёплое пятно света */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-sand/40 blur-[120px]" />

      <div className="container-site relative grid items-center gap-x-8 gap-y-12 lg:grid-cols-12 lg:gap-y-10">
        <motion.div style={{ y: textY }} className="lg:col-span-7 lg:row-start-1 lg:self-end">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            Specialty coffee bar & roastery
          </motion.p>
          <h1 className="font-display text-[clamp(46px,6.6vw,96px)] font-medium leading-[0.95] tracking-[-0.02em] text-espresso">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className={`inline-block ${i === words.length - 1 ? 'italic text-coffee' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.08, ease }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-7 max-w-xl text-[17px] leading-relaxed text-espresso/70 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
          >
            {hero.subtitle}
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
          >
            <a href="#menu" className="btn-primary group">
              Посмотреть меню
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#contacts" className="btn-ghost group">
              <MapPin className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              Найти нас
            </a>
          </motion.div>

        </motion.div>

        <motion.div style={{ y: archY }} className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:max-w-none">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[36px] bg-sand shadow-soft lg:aspect-[4/5.4]"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, delay: 0.2, ease }}
          >
            <motion.img
              src={hero.image}
              alt="Бариста наливает молоко в капучино, рисуя латте-арт"
              style={{ y: imgY, scale: imgScale }}
              className="absolute inset-0 h-full w-full object-cover"
              fetchpriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent" />
          </motion.div>

          <div className="absolute -left-4 top-10 h-28 w-28 rounded-full bg-milk/90 p-1 shadow-card backdrop-blur sm:-left-10 sm:h-32 sm:w-32">
            <Stamp />
            <Coffee className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-coffee" strokeWidth={1.6} />
          </div>

          <motion.div
            className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-3xl bg-white/95 p-4 shadow-soft backdrop-blur sm:-left-10 sm:right-auto sm:max-w-[300px]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease }}
          >
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-milk text-coffee">
              <Coffee className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <span className="text-sm leading-snug">
              <span className="block text-espresso/55">Сегодня в воронке V60</span>
              <span className="font-semibold text-espresso">Колумбия Уила · мёд, яблоко</span>
            </span>
          </motion.div>
        </motion.div>
        <motion.dl
          className="mt-6 grid max-w-xl grid-cols-3 gap-4 border-t border-espresso/10 pt-7 lg:col-span-7 lg:row-start-2 lg:mt-0 lg:self-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          {hero.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-espresso sm:text-4xl">{s.value}</dd>
              <dd className="mt-1 text-[13px] leading-snug text-espresso/55">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a href="#about" aria-label="Прокрутить вниз"
         className="absolute bottom-6 left-1/2 hidden h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-espresso/15 text-espresso/60 transition hover:border-coffee hover:text-coffee lg:flex">
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  )
}
