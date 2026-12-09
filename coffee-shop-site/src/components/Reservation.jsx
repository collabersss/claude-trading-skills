import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2, Minus, Plus, Users } from 'lucide-react'
import Reveal from './ui/Reveal'
import { reservation, contacts } from '../data/content'

// локальная дата в формате YYYY-MM-DD (без toISOString, чтобы не съехать в UTC)
const localISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

// +7 (999) 123-45-67
function formatPhone(raw) {
  let d = raw.replace(/\D/g, '')
  if (d.startsWith('8')) d = '7' + d.slice(1)
  if (!d.startsWith('7')) d = '7' + d
  d = d.slice(0, 11)
  const p = [d.slice(1, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)]
  let out = '+7'
  if (p[0]) out += ` (${p[0]}`
  if (p[0].length === 3) out += ')'
  if (p[1]) out += ` ${p[1]}`
  if (p[2]) out += `-${p[2]}`
  if (p[3]) out += `-${p[3]}`
  return out
}

const empty = { name: '', phone: '', date: '', time: '', guests: 2, comment: '', agree: false }

function validate(v) {
  const e = {}
  const today = new Date()
  if (!v.name.trim()) e.name = 'Как к вам обращаться?'
  else if (!/^[A-Za-zА-Яа-яЁё\s'-]{2,40}$/.test(v.name.trim())) e.name = 'Только буквы, от 2 до 40 символов'
  if (v.phone.replace(/\D/g, '').length !== 11) e.phone = 'Введите номер полностью: +7 (XXX) XXX-XX-XX'
  if (!v.date) e.date = 'Выберите дату'
  else {
    const max = new Date(); max.setDate(max.getDate() + 60)
    if (v.date < localISO(today)) e.date = 'Дата уже прошла'
    else if (v.date > localISO(max)) e.date = 'Бронируем не дальше чем на 60 дней'
  }
  if (!v.time) e.time = 'Выберите время'
  else if (v.date === localISO(today)) {
    const [h, m] = v.time.split(':').map(Number)
    const slot = new Date(); slot.setHours(h, m, 0, 0)
    if (slot - today < 60 * 60 * 1000) e.time = 'На сегодня — не раньше чем через час'
  }
  if (v.guests < 1 || v.guests > 12) e.guests = 'От 1 до 12 гостей'
  if (v.comment.length > 300) e.comment = 'Не больше 300 символов'
  if (!v.agree) e.agree = 'Нужно согласие на обработку данных'
  return e
}

/** Заглушка отправки. Подключите сюда ваш API / CRM / Telegram-бота. */
const submitReservation = (data) => new Promise((resolve) => setTimeout(() => resolve(data), 900))

function Field({ label, error, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-espresso/80">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} role="alert" className="mt-1.5 text-[13px] text-red-800"
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Reservation() {
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const errors = useMemo(() => validate(values), [values])
  const minDate = localISO(new Date())

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setValues((v) => ({ ...v, [k]: k === 'phone' ? formatPhone(val) : val }))
  }
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))
  const err = (k) => (touched[k] ? errors[k] : undefined)
  const cls = (k) => `field ${err(k) ? 'field-error' : ''}`
  const aria = (k) => ({ 'aria-invalid': !!err(k), 'aria-describedby': err(k) ? `r-${k}-err` : undefined })

  async function onSubmit(e) {
    e.preventDefault()
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])))
    if (Object.keys(errors).length) {
      document.getElementById(`r-${Object.keys(errors)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    await submitReservation(values)
    setStatus('done')
  }

  const reset = () => { setValues(empty); setTouched({}); setStatus('idle') }
  const prettyDate = values.date
    ? new Date(`${values.date}T12:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'long' })
    : ''

  return (
    <section id="reserve" className="section bg-white">
      <div className="container-site">
        <div className="grid overflow-hidden rounded-[36px] bg-milk lg:grid-cols-[1fr_1.15fr]">
          <div className="relative min-h-[440px] sm:min-h-[400px] lg:min-h-full">
            <img src={reservation.image} alt="Столик у окна с френч-прессом" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-milk sm:p-10">
              <p className="eyebrow !text-sand before:!bg-sand/60">Бронь столика</p>
              <h2 className="font-display text-4xl font-medium leading-[1.05] sm:text-5xl">Оставим для вас лучший столик у окна</h2>
              <p className="mt-4 max-w-md text-milk/75">Подтвердим бронь звонком в течение 15 минут. Для компаний больше 12 человек звоните: <a className="whitespace-nowrap underline decoration-sand/50 underline-offset-4 hover:text-sand" href={contacts.phoneHref}>{contacts.phone}</a></p>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div key="done" className="flex h-full flex-col items-start justify-center py-10"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <motion.span className="flex h-16 w-16 items-center justify-center rounded-full bg-coffee text-milk"
                               initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}>
                    <Check className="h-8 w-8" strokeWidth={2.2} />
                  </motion.span>
                  <h3 className="mt-8 font-display text-4xl font-medium">Спасибо, {values.name.trim().split(' ')[0]}!</h3>
                  <p className="mt-4 max-w-md text-[17px] leading-relaxed text-espresso/70">
                    Заявка на <b className="font-semibold text-espresso">{prettyDate}, {values.time}</b> для {values.guests} {values.guests === 1 ? 'гостя' : 'гостей'} принята.
                    Мы перезвоним на номер <span className="whitespace-nowrap">{values.phone}</span>, чтобы подтвердить бронь.
                  </p>
                  <button type="button" onClick={reset} className="btn-ghost mt-8">Забронировать ещё</button>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2"
                             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
                  <Field label="Имя" id="r-name" error={err('name')}>
                    <input id="r-name" className={cls('name')} value={values.name} onChange={set('name')} onBlur={blur('name')}
                           placeholder="Анна" autoComplete="given-name" {...aria('name')} />
                  </Field>
                  <Field label="Телефон" id="r-phone" error={err('phone')}>
                    <input id="r-phone" type="tel" inputMode="tel" className={cls('phone')} value={values.phone}
                           onChange={set('phone')} onBlur={blur('phone')} onFocus={() => !values.phone && setValues((v) => ({ ...v, phone: '+7' }))}
                           placeholder="+7 (999) 123-45-67" autoComplete="tel" {...aria('phone')} />
                  </Field>
                  <Field label="Дата" id="r-date" error={err('date')}>
                    <input id="r-date" type="date" min={minDate} className={cls('date')} value={values.date}
                           onChange={set('date')} onBlur={blur('date')} {...aria('date')} />
                  </Field>
                  <Field label="Время" id="r-time" error={err('time')}>
                    <select id="r-time" className={`${cls('time')} appearance-none`} value={values.time} onChange={set('time')} onBlur={blur('time')} {...aria('time')}>
                      <option value="">Выберите время</option>
                      {reservation.times.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </Field>

                  <div className="sm:col-span-2">
                    <span className="mb-2 block text-sm font-semibold text-espresso/80" id="r-guests-label">Количество гостей</span>
                    <div className="flex items-center gap-3" role="group" aria-labelledby="r-guests-label">
                      <button type="button" aria-label="Меньше гостей" disabled={values.guests <= 1}
                              onClick={() => setValues((v) => ({ ...v, guests: Math.max(1, v.guests - 1) }))}
                              className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso/15 bg-white transition hover:border-coffee disabled:opacity-40">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="flex min-w-[96px] items-center justify-center gap-2 text-lg font-semibold" aria-live="polite">
                        <Users className="h-5 w-5 text-coffee" strokeWidth={1.8} /> {values.guests}
                      </span>
                      <button type="button" aria-label="Больше гостей" disabled={values.guests >= 12}
                              onClick={() => setValues((v) => ({ ...v, guests: Math.min(12, v.guests + 1) }))}
                              className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso/15 bg-white transition hover:border-coffee disabled:opacity-40">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <Field label="Пожелания (необязательно)" id="r-comment" error={err('comment')}>
                      <textarea id="r-comment" rows={3} className={`${cls('comment')} resize-none`} value={values.comment}
                                onChange={set('comment')} onBlur={blur('comment')} placeholder="Столик у окна, детский стул, повод…" {...aria('comment')} />
                    </Field>
                    <p className="mt-1 text-right text-xs text-espresso/40">{values.comment.length}/300</p>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-espresso/70">
                      <input id="r-agree" type="checkbox" checked={values.agree} onChange={set('agree')} onBlur={blur('agree')}
                             className="mt-0.5 h-5 w-5 flex-none accent-coffee" {...aria('agree')} />
                      Согласен(на) на обработку персональных данных для подтверждения брони
                    </label>
                    {err('agree') && <p id="r-agree-err" role="alert" className="mt-1.5 text-[13px] text-red-800">{err('agree')}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
                      {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Отправляем…</> : 'Забронировать столик'}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
