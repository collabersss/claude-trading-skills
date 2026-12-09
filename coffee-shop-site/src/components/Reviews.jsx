import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Star, Quote } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { reviews } from '../data/content'

function Stars({ value }) {
  return (
    <div className="flex gap-0.5" aria-label={`Оценка ${value} из 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`h-4 w-4 ${n <= value ? 'fill-coffee text-coffee' : 'text-espresso/20'}`} strokeWidth={1.5} />
      ))}
    </div>
  )
}

export default function Reviews() {
  const track = useRef(null)
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1).replace('.', ',')

  // карусель — нативный скролл со snap; кнопки листают на одну карточку
  const scroll = (dir) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('[data-card]')
    el.scrollBy({ left: dir * ((card?.offsetWidth || 320) + 20), behavior: 'smooth' })
  }

  return (
    <section id="reviews" className="section overflow-hidden">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Отзывы" title="Что говорят наши гости" />
          <Reveal className="mb-12 flex items-center gap-6 sm:mb-16">
            <div className="text-right">
              <p className="font-display text-5xl font-semibold leading-none">{avg}</p>
              <p className="mt-1 text-sm text-espresso/55">средняя оценка</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => scroll(-1)} aria-label="Предыдущий отзыв"
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso/15 transition hover:border-espresso hover:bg-espresso hover:text-milk">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Следующий отзыв"
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso/15 transition hover:border-espresso hover:bg-espresso hover:text-milk">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </Reveal>
        </div>

        <div
          ref={track}
          tabIndex={0}
          aria-label="Отзывы гостей"
          onKeyDown={(e) => { if (e.key === 'ArrowRight') scroll(1); if (e.key === 'ArrowLeft') scroll(-1) }}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8"
        >
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.07}
                    className="w-[86%] flex-none snap-start sm:w-[420px]">
              <figure data-card className="group relative flex h-full flex-col rounded-[28px] bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                <Quote className="absolute right-7 top-7 h-10 w-10 text-sand transition-colors duration-500 group-hover:text-coffee/40" strokeWidth={1.2} />
                <Stars value={r.rating} />
                <blockquote className="mt-6 flex-1 font-display text-[22px] leading-snug text-espresso/90">«{r.text}»</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-espresso/10 pt-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sand font-display text-lg font-semibold text-espresso">
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold">{r.name}</span>
                    <span className="block text-sm text-espresso/55">{r.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-espresso/40">Демонстрационные отзывы для макета — замените на отзывы ваших гостей.</p>
      </div>
    </section>
  )
}
