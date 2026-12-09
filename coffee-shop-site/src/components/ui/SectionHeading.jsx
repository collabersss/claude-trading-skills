import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, light = false, align = 'left' }) {
  const center = align === 'center'
  return (
    <Reveal className={`mb-12 max-w-2xl sm:mb-16 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`eyebrow ${light ? '!text-sand before:!bg-sand/60' : ''} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
      )}
      <h2 className={`font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-[56px] ${light ? 'text-milk' : 'text-espresso'}`}>
        {title}
      </h2>
      {text && <p className={`mt-5 text-[17px] leading-relaxed ${light ? 'text-milk/70' : 'text-espresso/65'}`}>{text}</p>}
    </Reveal>
  )
}
