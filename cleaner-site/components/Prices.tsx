'use client'

const prices = [
  {
    name: 'Диван',
    price: 'от 50',
    unit: 'руб',
    icon: '🛋️',
    features: ['2–3 посадочных места', 'Любая ткань', 'Вывод пятен включён'],
    popular: false,
  },
  {
    name: 'Угловой диван',
    price: 'от 70',
    unit: 'руб',
    icon: '📐',
    features: ['Г-образные модели', 'Секционная чистка', 'Дезодорация в подарок'],
    popular: true,
  },
  {
    name: 'Ковёр',
    price: 'от 9',
    unit: 'руб/м²',
    icon: '🟫',
    features: ['Любой размер', 'Промывка и сушка', 'Чистка бахромы'],
    popular: false,
  },
  {
    name: 'Кресло',
    price: 'от 25',
    unit: 'руб',
    icon: '🪑',
    features: ['Мягкое и офисное', 'Все типы обивки', 'Чистка колёс'],
    popular: false,
  },
  {
    name: 'Матрас',
    price: 'от 20',
    unit: 'руб',
    icon: '🛏️',
    features: ['Уничтожение клещей', 'Обеззараживание', 'Любой размер'],
    popular: false,
  },
  {
    name: 'Стул',
    price: 'от 8',
    unit: 'руб',
    icon: '🪑',
    features: ['Обеденные, офисные', 'Мягкие сиденья', 'Чистка каркаса'],
    popular: false,
  },
  {
    name: 'Подушка',
    price: 'от 5',
    unit: 'руб',
    icon: '💤',
    features: ['Декоративные', 'Спальные подушки', 'Деликатная чистка'],
    popular: false,
  },
]

export default function Prices() {
  return (
    <section id="prices" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 section-fade">
          <span className="inline-block text-brand-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Прозрачные цены
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-6">
            Сколько стоит{' '}
            <span className="gradient-text">химчистка?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Никаких скрытых доплат. Финальную стоимость скажем при осмотре.
            Минимальный заказ — 30 руб.
          </p>
        </div>

        {/* Price grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {prices.map((item, i) => (
            <div
              key={item.name}
              className={`section-fade relative rounded-2xl p-6 transition-all duration-300 price-card ${
                item.popular
                  ? 'bg-gradient-to-br from-brand-800/40 to-brand-900/60 border border-brand-400/40 glow-brand'
                  : 'glass border border-white/5 hover:border-brand-400/20'
              }`}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {item.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-400 to-accent-500 text-dark text-xs font-bold px-4 py-1 rounded-full">
                  🔥 Популярное
                </div>
              )}

              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-display text-xl font-bold text-white mb-1">{item.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`font-display text-3xl font-black ${item.popular ? 'gradient-text' : 'text-brand-300'}`}>
                  {item.price}
                </span>
                <span className="text-slate-400 text-sm">{item.unit}</span>
              </div>

              <ul className="space-y-2">
                {item.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
                    <svg className="w-4 h-4 text-accent-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA under prices */}
        <div className="mt-12 text-center section-fade">
          <p className="text-slate-400 mb-6">
            Не нашли нужную услугу? Звоните — рассчитаем индивидуально!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#contact" className="btn-primary">
              <span>Рассчитать стоимость</span>
            </a>
            <a
              href="tel:+375XXXXXXXXX"
              className="flex items-center gap-2 text-brand-400 hover:text-brand-300 font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              +375 XX XXX-XX-XX
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
