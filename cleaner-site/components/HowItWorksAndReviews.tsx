'use client'

const steps = [
  {
    num: '01',
    title: 'Оставьте заявку',
    desc: 'Позвоните или заполните форму на сайте. Скажите что нужно почистить — рассчитаем стоимость сразу.',
    icon: '📞',
  },
  {
    num: '02',
    title: 'Согласуем время',
    desc: 'Выберете удобное время — выедем в тот же день или на следующий. Работаем 7 дней в неделю.',
    icon: '📅',
  },
  {
    num: '03',
    title: 'Мастер приедет',
    desc: 'Профессионал приезжает со всем оборудованием и средствами. Вам ничего не нужно готовить.',
    icon: '🚗',
  },
  {
    num: '04',
    title: 'Принимаете результат',
    desc: 'Мебель почищена, сушится 2–4 часа. Оплата только после вашей довольной оценки работы.',
    icon: '✨',
  },
]

const reviews = [
  {
    name: 'Алина К.',
    text: 'Заказывала чистку углового дивана, были серьёзные пятна от детей и кота. Результат поразительный — как будто купила новый! Мастер работал аккуратно, объяснял каждый шаг.',
    rating: 5,
    service: 'Угловой диван',
    date: '2 недели назад',
    avatar: 'АК',
  },
  {
    name: 'Сергей М.',
    text: 'Очень доволен! Ковёр был в жутком состоянии после ремонта. Теперь как новый. Цена адекватная, работают быстро. Буду обращаться снова.',
    rating: 5,
    service: 'Ковёр 3×4 м',
    date: '1 месяц назад',
    avatar: 'СМ',
  },
  {
    name: 'Наталья П.',
    text: 'Чистила матрас и два кресла. Пришли вовремя, всё сделали профессионально. Запах ушёл полностью. Рекомендую всем знакомым!',
    rating: 5,
    service: 'Матрас + 2 кресла',
    date: '3 недели назад',
    avatar: 'НП',
  },
  {
    name: 'Дмитрий В.',
    text: 'Брали комплексную чистку — диван, 4 стула, ковёр. Сделали скидку за объём. Качество отличное, мастер очень вежливый и опрятный.',
    rating: 5,
    service: 'Комплекс',
    date: '2 месяца назад',
    avatar: 'ДВ',
  },
]

export default function HowItWorksAndReviews() {
  return (
    <>
      {/* How it works */}
      <section id="how-it-works" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/10 via-transparent to-brand-900/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 section-fade">
            <span className="inline-block text-brand-400 text-sm font-semibold uppercase tracking-widest mb-4">
              Процесс
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-6">
              Как мы{' '}
              <span className="gradient-text">работаем</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="section-fade relative"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%+12px)] right-[-12px] h-px bg-gradient-to-r from-brand-400/40 to-transparent z-0" />
                )}

                <div className="glass rounded-2xl p-6 relative z-10 h-full hover:border-brand-400/20 border border-white/5 transition-all duration-300 price-card">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display text-5xl font-black text-brand-400/20">{step.num}</span>
                    <span className="text-4xl">{step.icon}</span>
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 section-fade">
            <span className="inline-block text-accent-400 text-sm font-semibold uppercase tracking-widest mb-4">
              Отзывы
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-6">
              Что говорят{' '}
              <span className="gradient-text">клиенты</span>
            </h2>
            <div className="flex justify-center items-center gap-4">
              <div className="flex gap-1">
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <span className="text-white font-bold text-lg">4.9</span>
              <span className="text-slate-400 text-sm">из 5 (127 отзывов)</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map((r, i) => (
              <div
                key={r.name}
                className="section-fade glass rounded-2xl p-6 flex flex-col gap-4 border border-white/5 hover:border-brand-400/20 transition-all duration-300"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed flex-1">"{r.text}"</p>

                <div>
                  <span className="text-xs text-brand-400 font-medium">{r.service}</span>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="w-8 h-8 rounded-full bg-brand-600/30 border border-brand-400/30 flex items-center justify-center text-xs font-bold text-brand-300">
                      {r.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{r.name}</p>
                      <p className="text-xs text-slate-500">{r.date}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
