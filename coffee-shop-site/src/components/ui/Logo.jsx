import { brand } from '../../data/content'

/** Знак: кофейное зерно в круге + логотип. */
export default function Logo({ light = false }) {
  const ink = light ? '#F5F0E8' : '#29211D'
  return (
    <a href="#top" className="group inline-flex items-center gap-2.5" aria-label={`${brand.full} — наверх`}>
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-[20deg]">
        <circle cx="17" cy="17" r="16" fill="#6B4226" />
        <ellipse cx="17" cy="17" rx="7" ry="10" fill="none" stroke="#F5F0E8" strokeWidth="1.6" transform="rotate(25 17 17)" />
        <path d="M14.2 8.6c3.6 3.4-1 13.4 2.4 17" fill="none" stroke="#F5F0E8" strokeWidth="1.6" strokeLinecap="round" transform="rotate(25 17 17)" />
      </svg>
      <span className="font-display text-[26px] font-semibold leading-none tracking-tight" style={{ color: ink }}>
        {brand.name}
        <span className="ml-1 font-sans text-[11px] font-semibold tracking-normal opacity-60">coffee</span>
      </span>
    </a>
  )
}
