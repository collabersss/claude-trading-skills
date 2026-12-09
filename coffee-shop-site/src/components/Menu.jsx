import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { menu, menuCategories } from '../data/content'

const price = (n) => `${n.toLocaleString('ru-RU')} ₽`

function ProductCard({ item, index }) {
  const [liked, setLiked] = useState(false)
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_1px_0_rgba(41,33,29,0.06)] transition-shadow duration-500 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand/40">
        <img src={item.image} alt={item.name} loading="lazy"
             className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {item.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-milk/95 px-3 py-1 text-xs font-semibold text-coffee backdrop-blur">{item.tag}</span>
        )}
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-pressed={liked}
          aria-label={liked ? `Убрать «${item.name}» из избранного` : `Добавить «${item.name}» в избранное`}
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-milk/90 text-espresso backdrop-blur transition hover:scale-110"
        >
          <motion.span animate={liked ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}>
            <Heart className={`h-[18px] w-[18px] ${liked ? 'fill-coffee text-coffee' : ''}`} strokeWidth={1.8} />
          </motion.span>
        </button>
        <span className="absolute bottom-4 left-4 translate-y-3 text-sm font-medium text-milk opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {item.volume}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[26px] font-semibold leading-tight">{item.name}</h3>
          <span className="whitespace-nowrap text-lg font-semibold text-coffee">{price(item.price)}</span>
        </div>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-espresso/60">{item.desc}</p>
        <div className="mt-5 h-px w-full origin-left scale-x-[0.15] bg-coffee/40 transition-transform duration-700 group-hover:scale-x-100" />
      </div>
    </motion.article>
  )
}

export default function Menu() {
  const [cat, setCat] = useState(menuCategories[0].id)
  const items = menu[cat]

  return (
    <section id="menu" className="section">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Меню"
            title="Напитки и десерты, ради которых возвращаются"
            text="Зерно обжариваем сами, молоко — с фермы во Владимирской области, десерты печём каждое утро."
          />
          <div role="tablist" aria-label="Категории меню"
               className="no-scrollbar -mx-5 mb-12 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:mb-16 sm:px-0 lg:flex-none">
            <div className="flex gap-1.5 rounded-full bg-white p-1.5 shadow-[0_1px_0_rgba(41,33,29,0.06)]">
              {menuCategories.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  type="button"
                  aria-selected={cat === c.id}
                  onClick={() => setCat(c.id)}
                  className={`relative min-h-[44px] whitespace-nowrap rounded-full px-5 text-[15px] font-semibold transition-colors ${
                    cat === c.id ? 'text-milk' : 'text-espresso/65 hover:text-espresso'
                  }`}
                >
                  {cat === c.id && (
                    <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-espresso" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <ProductCard key={`${cat}-${item.name}`} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 text-center text-sm text-espresso/50">
          Любой напиток — на овсяном, миндальном или кокосовом молоке (+60&nbsp;₽). Цены указаны в рублях.
        </p>
      </div>
    </section>
  )
}
