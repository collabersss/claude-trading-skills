import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu as MenuIcon, X, Phone } from 'lucide-react'
import Logo from './ui/Logo'
import SocialIcon from './ui/SocialIcon'
import { nav, contacts, socials } from '../data/content'

function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

const ids = nav.map((n) => n.id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // блокируем прокрутку страницы, пока открыто мобильное меню; Esc закрывает
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-espresso/10 bg-milk/80 py-3 backdrop-blur-xl' : 'py-5'
        }`}
      >
        <div className="container-site flex items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Основная навигация" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:text-coffee ${
                      active === item.id ? 'text-coffee' : 'text-espresso/75'
                    }`}
                  >
                    {item.label}
                    {active === item.id && (
                      <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-coffee" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href={contacts.phoneHref} className="hidden items-center gap-2 px-3 text-[15px] font-medium text-espresso/75 hover:text-coffee xl:inline-flex">
              <Phone className="h-4 w-4" strokeWidth={1.8} /> {contacts.phone}
            </a>
            <a href="#reserve" className="btn-primary hidden !min-h-[44px] !px-5 sm:inline-flex">Забронировать</a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 bg-milk/60 lg:hidden"
              aria-label="Открыть меню"
              aria-expanded={open}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="grain fixed inset-0 z-[60] flex flex-col bg-espresso text-milk lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
          >
            <div className="container-site flex items-center justify-between py-5">
              <Logo light />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-milk/25"
                aria-label="Закрыть меню"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="container-site flex flex-1 flex-col justify-center" aria-label="Мобильная навигация">
              <ul className="space-y-2">
                {[...nav, { id: 'reserve', label: 'Бронь столика' }].map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.5 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="block py-1 font-display text-[44px] leading-tight transition-colors hover:text-sand"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-site space-y-4 pb-10">
              <a href={contacts.phoneHref} className="block text-lg text-milk/85">{contacts.phone}</a>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a key={s.id} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                     className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-milk/25 hover:bg-milk hover:text-espresso">
                    <SocialIcon id={s.id} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
