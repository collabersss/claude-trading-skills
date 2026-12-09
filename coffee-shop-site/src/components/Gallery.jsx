import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { gallery, socials } from '../data/content'
import SocialIcon from './ui/SocialIcon'

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + gallery.length) % gallery.length), [])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [index, close, step])

  const ig = socials.find((s) => s.id === 'instagram')

  return (
    <section id="gallery" className="section bg-white">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Галерея" title="Свет, дерево и запах свежей обжарки" />
          <Reveal className="mb-12 sm:mb-16">
            <a href={ig.href} target="_blank" rel="noreferrer" className="btn-ghost group">
              <SocialIcon id="instagram" className="h-4 w-4" /> {ig.handle}
            </a>
          </Reveal>
        </div>

        <div className="grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.06} className={`${g.span} ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative h-full w-full overflow-hidden rounded-[24px] bg-sand/40"
                aria-label={`Открыть фото: ${g.alt}`}
              >
                <img src={g.src} alt={g.alt} loading="lazy"
                     className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
                <span className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/25" />
                <span className="absolute bottom-3 right-3 flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-milk/95 text-espresso opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/95 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
            role="dialog" aria-modal="true" aria-label="Просмотр фото"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={gallery[index].src}
                alt={gallery[index].alt}
                className="max-h-[82vh] max-w-full rounded-2xl object-contain shadow-soft"
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-milk/70">
              {index + 1} / {gallery.length} · {gallery[index].alt}
            </p>
            <button type="button" onClick={close} aria-label="Закрыть"
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-milk/10 text-milk hover:bg-milk hover:text-espresso">
              <X className="h-5 w-5" />
            </button>
            {[-1, 1].map((d) => (
              <button key={d} type="button" aria-label={d < 0 ? 'Предыдущее фото' : 'Следующее фото'}
                      onClick={(e) => { e.stopPropagation(); step(d) }}
                      className={`absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-milk/10 text-milk transition hover:bg-milk hover:text-espresso ${d < 0 ? 'left-3 sm:left-6' : 'right-3 sm:right-6'}`}>
                {d < 0 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
