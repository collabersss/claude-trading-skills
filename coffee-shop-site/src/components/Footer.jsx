import { ArrowUp } from 'lucide-react'
import Logo from './ui/Logo'
import SocialIcon from './ui/SocialIcon'
import { brand, nav, contacts, socials, gallery } from '../data/content'

export default function Footer() {
  const ig = socials.find((s) => s.id === 'instagram')
  return (
    <footer className="grain relative overflow-hidden bg-espresso pt-20 text-milk">
      <div className="container-site relative">
        <div className="grid gap-12 border-b border-milk/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-milk/60">
              Specialty-кофейня и обжарочная в центре Москвы. Варим кофе, который хочется пить медленно.
            </p>
            <a href="#reserve" className="btn-light mt-7 !min-h-[44px]">Забронировать столик</a>
          </div>

          <nav aria-label="Навигация в подвале">
            <p className="mb-5 text-sm font-semibold text-sand">Навигация</p>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.id}><a href={`#${n.id}`} className="text-milk/70 transition hover:text-milk hover:underline hover:decoration-sand hover:underline-offset-4">{n.label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-5 text-sm font-semibold text-sand">Контакты</p>
            <ul className="space-y-3 text-milk/70">
              <li>{contacts.address}</li>
              <li><a href={contacts.phoneHref} className="whitespace-nowrap hover:text-milk">{contacts.phone}</a></li>
              <li><a href={`mailto:${contacts.email}`} className="hover:text-milk">{contacts.email}</a></li>
              <li className="whitespace-nowrap">Ежедневно с 08:00</li>
            </ul>
          </div>

          <div>
            <p className="mb-5 text-sm font-semibold text-sand">Instagram</p>
            <a href={ig.href} target="_blank" rel="noreferrer" className="group block" aria-label={`Instagram ${ig.handle}`}>
              <div className="grid grid-cols-3 gap-2">
                {gallery.slice(1, 7).map((g) => (
                  <div key={g.src} className="aspect-square overflow-hidden rounded-xl">
                    <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />
                  </div>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-2 text-milk/80 group-hover:text-milk">
                <SocialIcon id="instagram" className="h-4 w-4" /> {ig.handle}
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 py-8 text-sm text-milk/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {brand.full}. Все права защищены.</p>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                 className="flex h-11 w-11 items-center justify-center rounded-full border border-milk/15 text-milk/70 transition hover:border-milk hover:bg-milk hover:text-espresso">
                <SocialIcon id={s.id} className="h-4 w-4" />
              </a>
            ))}
            <a href="#top" aria-label="Наверх"
               className="ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-coffee text-milk transition hover:-translate-y-1 hover:bg-sand hover:text-espresso">
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p aria-hidden="true" className="pointer-events-none select-none pb-2 text-center font-display text-[clamp(80px,22vw,300px)] font-semibold leading-[0.8] text-milk/[0.04]">
          Krona
        </p>
      </div>
    </footer>
  )
}
