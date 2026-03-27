'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function ContactAndFooter() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '', date: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      toast.error('Заполните имя и телефон')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        toast.success('Заявка отправлена! Перезвоним в течение 15 минут.')
        setForm({ name: '', phone: '', service: '', message: '', date: '' })
      } else {
        toast.error('Ошибка. Пожалуйста, позвоните нам напрямую.')
      }
    } catch {
      toast.error('Ошибка сети. Позвоните нам напрямую.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Contact section */}
      <section id="contact" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/8 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div className="section-fade">
              <span className="inline-block text-brand-400 text-sm font-semibold uppercase tracking-widest mb-4">
                Связаться
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-6">
                Оставьте{' '}
                <span className="gradient-text">заявку</span>
              </h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                Перезвоним в течение 15 минут. Рассчитаем стоимость бесплатно.
                Выезжаем по всему Минску и Минской области.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: '📞',
                    title: 'Телефон',
                    val: '+375 XX XXX-XX-XX',
                    sub: 'Звоним и пишем в WhatsApp/Viber',
                    href: 'tel:+375XXXXXXXXX',
                  },
                  {
                    icon: '⏰',
                    title: 'Режим работы',
                    val: 'Пн–Пт: 8:00–20:00',
                    sub: 'Сб–Вс: 9:00–18:00',
                  },
                  {
                    icon: '📍',
                    title: 'Зона выезда',
                    val: 'Минск и Минская область',
                    sub: 'В пределах 50 км от МКАД',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">{item.title}</p>
                      {item.href ? (
                        <a href={item.href} className="text-white font-semibold hover:text-brand-300 transition-colors">
                          {item.val}
                        </a>
                      ) : (
                        <p className="text-white font-semibold">{item.val}</p>
                      )}
                      <p className="text-sm text-slate-500">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Messengers */}
              <div className="flex gap-3 mt-10">
                <a
                  href="https://wa.me/375XXXXXXXXX"
                  className="flex items-center gap-2 bg-green-600/20 border border-green-500/30 hover:border-green-400/60 text-green-400 px-5 py-3 rounded-xl font-medium text-sm transition-all"
                  target="_blank" rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
                <a
                  href="viber://chat?number=375XXXXXXXXX"
                  className="flex items-center gap-2 bg-purple-600/20 border border-purple-500/30 hover:border-purple-400/60 text-purple-400 px-5 py-3 rounded-xl font-medium text-sm transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.4 0C8.43.04 2.37 1.64.55 7.03-.07 8.85-.3 10.5-.3 12c0 3.65 1.3 6.73 3.67 8.84v3.62a.63.63 0 001.07.44l2.46-2.49a15.15 15.15 0 004.5.68c.42 0 .84-.02 1.26-.05 5.06-.36 9.4-3.84 10.14-8.97.34-2.45.22-6.25-1.62-9.15C19.27 1.6 16.03.02 11.4 0zm-.08 1.62c4.07 0 6.98 1.44 8.74 4.27 1.6 2.63 1.7 6.06 1.4 8.26-.62 4.37-4.36 7.27-8.8 7.59-.38.03-.78.04-1.18.04a13.51 13.51 0 01-4.22-.68l-.28-.09-2.1 2.12V20.1l-.23-.19C2.78 18.13 1.32 15.34 1.32 12c0-1.38.2-2.86.77-4.5C3.6 3.13 8.56 1.65 11.32 1.62zm.37 3.06c-.37 0-.37.56 0 .57 3.26.1 5.88 2.6 5.97 5.73.01.36.58.36.58 0-.1-3.46-2.96-6.2-6.55-6.3zm-2.85 1.2c-.43-.04-.9.05-1.29.28-.65.37-1.12 1.03-1.22 1.78-.18 1.26.23 2.34.93 3.37l.03.05c.76 1.03 1.75 1.9 2.9 2.49.53.27 1.1.48 1.69.48.46 0 .93-.14 1.3-.46.25-.22.38-.51.37-.8 0-.47-.2-.92-.6-1.12l-1.17-.66c-.4-.23-.86-.04-1.06.29l-.23.37c-.2.32-.64.47-.99.3-.87-.42-2.14-1.61-2.52-2.46-.14-.32 0-.75.3-.95l.38-.25c.34-.22.46-.67.25-1.04l-.64-1.15c-.17-.32-.49-.49-.83-.52l.39.01zm4.7.95c-.36 0-.36.56 0 .57 1.83.07 3.3 1.5 3.37 3.27.01.36.57.36.57 0-.08-2.1-1.8-3.77-3.94-3.84z"/>
                  </svg>
                  Viber
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="section-fade">
              <form
                onSubmit={handleSubmit}
                className="glass rounded-3xl p-8 border border-white/10"
              >
                <h3 className="font-display text-2xl font-bold text-white mb-8">
                  Заказать выезд мастера
                </h3>

                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-slate-400 font-medium mb-2">Ваше имя *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Александр"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400 transition-colors text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 font-medium mb-2">Телефон *</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+375 XX XXX-XX-XX"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400 transition-colors text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 font-medium mb-2">Что нужно почистить?</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400 transition-colors text-sm"
                    >
                      <option value="" className="bg-slate-900">Выберите услугу</option>
                      <option value="Диван" className="bg-slate-900">Диван (от 50 руб)</option>
                      <option value="Угловой диван" className="bg-slate-900">Угловой диван (от 70 руб)</option>
                      <option value="Ковёр" className="bg-slate-900">Ковёр (от 9 руб/м²)</option>
                      <option value="Кресло" className="bg-slate-900">Кресло (от 25 руб)</option>
                      <option value="Матрас" className="bg-slate-900">Матрас (от 20 руб)</option>
                      <option value="Стул" className="bg-slate-900">Стул (от 8 руб)</option>
                      <option value="Подушка" className="bg-slate-900">Подушка (от 5 руб)</option>
                      <option value="Комплекс" className="bg-slate-900">Несколько позиций</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 font-medium mb-2">Удобное время выезда</label>
                    <input
                      type="datetime-local"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 font-medium mb-2">Комментарий</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Опишите состояние мебели, пятна, особые требования..."
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400 transition-colors text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span className="flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg>
                          Отправляем...
                        </>
                      ) : (
                        <>
                          Отправить заявку
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </span>
                  </button>

                  <p className="text-xs text-slate-600 text-center">
                    Нажимая «Отправить», вы соглашаетесь с обработкой персональных данных
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <span className="font-display text-xl font-bold text-white">
                  Чисто<span className="gradient-text">Мебель</span>
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Профессиональная выездная химчистка мебели в Минске и области.
                Работаем с 2021 года. 500+ довольных клиентов.
              </p>
            </div>

            <div>
              <p className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">Услуги</p>
              <ul className="space-y-2 text-sm text-slate-500">
                {['Химчистка дивана', 'Химчистка ковра', 'Чистка кресла', 'Чистка матраса', 'Чистка стульев'].map((s) => (
                  <li key={s}>
                    <a href="#prices" className="hover:text-brand-400 transition-colors">{s}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">Контакты</p>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex items-center gap-2">
                  <span>📞</span>
                  <a href="tel:+375XXXXXXXXX" className="hover:text-brand-400 transition-colors">+375 XX XXX-XX-XX</a>
                </li>
                <li className="flex items-center gap-2">
                  <span>📍</span>
                  <span>Минск и область</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>⏰</span>
                  <span>Пн–Вс: 8:00–20:00</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-600 text-sm">
              © 2024 ЧистоМебель. Все права защищены.
            </p>
            <div className="flex gap-6 text-sm text-slate-600">
              <a href="#" className="hover:text-slate-400 transition-colors">Политика конфиденциальности</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
