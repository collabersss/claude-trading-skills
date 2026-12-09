import { Clock, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import SocialIcon from './ui/SocialIcon'
import { contacts, socials, brand } from '../data/content'

/** Стилизованная карта района (SVG). Для реальной карты замените на виджет Яндекс/Google Maps. */
function MapArt() {
  return (
    <svg viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="600" height="460" fill="#EDE4D6" />
      <g fill="#E4D8C5">
        {[[30, 30, 140, 90], [200, 20, 120, 110], [350, 30, 220, 70], [30, 160, 110, 120], [380, 140, 190, 120], [30, 320, 180, 110], [250, 330, 120, 100], [400, 300, 170, 130]].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="14" />
        ))}
      </g>
      {/* пруд */}
      <rect x="175" y="160" width="175" height="135" rx="22" fill="#CFD9CF" />
      <rect x="200" y="182" width="125" height="90" rx="16" fill="#B7CAD0" />
      <g stroke="#FFFFFF" strokeWidth="14" fill="none" strokeLinecap="round">
        <path d="M0 140 H600" /><path d="M0 305 H600" /><path d="M175 0 V460" /><path d="M365 0 V460" />
        <path d="M0 450 C150 420 300 470 600 420" strokeWidth="9" />
      </g>
      <g fontFamily="Manrope" fontSize="13" fill="#29211D" opacity=".55" fontWeight="600">
        <text x="210" y="232">Патриаршие пруды</text>
        <text x="385" y="128">Малый Козихинский пер.</text>
      </g>
      <g transform="translate(450 200)">
        <circle r="38" fill="#6B4226" opacity=".15"><animate attributeName="r" values="22;44;22" dur="2.6s" repeatCount="indefinite" /><animate attributeName="opacity" values=".3;0;.3" dur="2.6s" repeatCount="indefinite" /></circle>
        <path d="M0 -42 C-20 -42 -28 -26 -28 -16 C-28 4 0 22 0 22 C0 22 28 4 28 -16 C28 -26 20 -42 0 -42Z" fill="#29211D" />
        <circle cy="-16" r="10" fill="#F5F0E8" />
      </g>
    </svg>
  )
}

export default function Contacts() {
  return (
    <section id="contacts" className="section">
      <div className="container-site">
        <SectionHeading eyebrow="Контакты" title="Заходите на чашку — мы рядом с Патриаршими" />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal className="rounded-[28px] bg-white p-7">
              <MapPin className="h-5 w-5 text-coffee" strokeWidth={1.8} />
              <p className="mt-4 text-lg font-semibold">{contacts.address}</p>
              <p className="mt-1 text-sm text-espresso/55">{contacts.addressNote}</p>
            </Reveal>
            <Reveal delay={0.05} className="rounded-[28px] bg-white p-7">
              <Phone className="h-5 w-5 text-coffee" strokeWidth={1.8} />
              <a href={contacts.phoneHref} className="mt-4 block whitespace-nowrap text-lg font-semibold hover:text-coffee">{contacts.phone}</a>
              <a href={`mailto:${contacts.email}`} className="mt-1 inline-flex items-center gap-1.5 text-sm text-espresso/55 hover:text-coffee">
                <Mail className="h-3.5 w-3.5" /> {contacts.email}
              </a>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[28px] bg-white p-7 sm:col-span-2 lg:col-span-1">
              <Clock className="h-5 w-5 text-coffee" strokeWidth={1.8} />
              <dl className="mt-4 space-y-2.5">
                {contacts.hours.map((h) => (
                  <div key={h.days} className="flex items-baseline justify-between gap-4 border-b border-dashed border-espresso/10 pb-2.5 last:border-0 last:pb-0">
                    <dt className="text-espresso/70">{h.days}</dt>
                    <dd className="whitespace-nowrap font-semibold tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-1">
              {socials.map((s) => (
                <a key={s.id} href={s.href} target="_blank" rel="noreferrer"
                   className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-espresso/15 px-5 text-[15px] font-medium transition hover:border-espresso hover:bg-espresso hover:text-milk">
                  <SocialIcon id={s.id} className="h-4 w-4" /> {s.label}
                </a>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative min-h-[380px] overflow-hidden rounded-[32px] lg:min-h-full">
            <MapArt />
            <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-4 rounded-3xl bg-white/95 p-5 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-2xl font-semibold leading-tight">{brand.full}</p>
                <p className="text-sm text-espresso/60">{contacts.address}</p>
              </div>
              <a href={contacts.mapUrl} target="_blank" rel="noreferrer" className="btn-primary group !min-h-[44px] flex-none">
                Построить маршрут <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
