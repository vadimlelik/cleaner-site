'use client'

const services = [
  {
    icon: (
      <svg viewBox="0 0 60 40" className="w-14 h-10">
        <rect x="5" y="15" width="50" height="22" rx="6" fill="currentColor" opacity="0.3"/>
        <rect x="5" y="8" width="50" height="14" rx="5" fill="currentColor" opacity="0.5"/>
        <rect x="2" y="11" width="8" height="26" rx="4" fill="currentColor" opacity="0.6"/>
        <rect x="50" y="11" width="8" height="26" rx="4" fill="currentColor" opacity="0.6"/>
        <rect x="12" y="16" width="17" height="16" rx="3" fill="currentColor" opacity="0.4"/>
        <rect x="31" y="16" width="17" height="16" rx="3" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
    title: 'Диваны и кресла',
    desc: 'Удаляем пятна, запахи, клещей. Восстанавливаем свежесть любой ткани — велюр, рогожка, нубук, кожа.',
    tags: ['Диван', 'Угловой диван', 'Кресло'],
    color: 'brand',
  },
  {
    icon: (
      <svg viewBox="0 0 60 50" className="w-14 h-12">
        <rect x="5" y="5" width="50" height="38" rx="4" fill="currentColor" opacity="0.3"/>
        <line x1="5" y1="15" x2="55" y2="15" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
        <line x1="5" y1="25" x2="55" y2="25" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
        <line x1="5" y1="35" x2="55" y2="35" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
        <line x1="18" y1="5" x2="18" y2="43" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
        <line x1="31" y1="5" x2="31" y2="43" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
        <line x1="44" y1="5" x2="44" y2="43" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
        <rect x="2" y="41" width="56" height="5" rx="2" fill="currentColor" opacity="0.5"/>
      </svg>
    ),
    title: 'Ковры и дорожки',
    desc: 'Промывка, чистка от пыли и аллергенов. Работаем с коврами любых размеров прямо у вас дома.',
    tags: ['Ковёр', 'Дорожка', 'Палас'],
    color: 'accent',
  },
  {
    icon: (
      <svg viewBox="0 0 60 45" className="w-14 h-11">
        <rect x="5" y="8" width="50" height="28" rx="8" fill="currentColor" opacity="0.3"/>
        <rect x="3" y="6" width="54" height="10" rx="5" fill="currentColor" opacity="0.5"/>
        <rect x="5" y="34" width="12" height="8" rx="2" fill="currentColor" opacity="0.4"/>
        <rect x="43" y="34" width="12" height="8" rx="2" fill="currentColor" opacity="0.4"/>
        <path d="M15 20 Q30 14 45 20" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.3"/>
      </svg>
    ),
    title: 'Матрасы',
    desc: 'Уничтожение пылевых клещей, удаление пятен. Обеззараживание — для здорового сна всей семьи.',
    tags: ['Матрас', 'Топпер'],
    color: 'gold',
  },
  {
    icon: (
      <svg viewBox="0 0 50 50" className="w-12 h-12">
        <path d="M25 5 L35 15 L35 38 L15 38 L15 15 Z" fill="currentColor" opacity="0.3"/>
        <rect x="10" y="36" width="30" height="6" rx="2" fill="currentColor" opacity="0.5"/>
        <rect x="18" y="38" width="4" height="8" rx="1" fill="currentColor" opacity="0.4"/>
        <rect x="28" y="38" width="4" height="8" rx="1" fill="currentColor" opacity="0.4"/>
        <ellipse cx="25" cy="15" rx="12" ry="8" fill="currentColor" opacity="0.5"/>
      </svg>
    ),
    title: 'Стулья и подушки',
    desc: 'Быстрая чистка обеденных и офисных стульев. Декоративные подушки — без деформации набивки.',
    tags: ['Стул', 'Подушка'],
    color: 'purple',
  },
]

const colorMap: Record<string, string> = {
  brand: 'text-brand-400 bg-brand-400/10 border-brand-400/20',
  accent: 'text-accent-400 bg-accent-400/10 border-accent-400/20',
  gold: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  purple: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
}

const tagColorMap: Record<string, string> = {
  brand: 'bg-brand-400/10 text-brand-300 border-brand-400/20',
  accent: 'bg-accent-400/10 text-accent-300 border-accent-400/20',
  gold: 'bg-yellow-400/10 text-yellow-300 border-yellow-400/20',
  purple: 'bg-purple-400/10 text-purple-300 border-purple-400/20',
}

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 section-fade">
          <span className="inline-block text-brand-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Что мы чистим
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-6">
            Все виды{' '}
            <span className="gradient-text">мягкой мебели</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Профессиональная выездная химчистка с гарантией результата.
            Работаем без выходных, выезжаем в день обращения.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`section-fade glass rounded-2xl p-6 border group hover:border-opacity-60 transition-all duration-300 price-card`}
              style={{ animationDelay: `${i * 0.1}s`, borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 border ${colorMap[s.color]}`}>
                {s.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs px-2.5 py-1 rounded-full border ${tagColorMap[s.color]}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Benefits bar */}
        <div className="mt-16 glass rounded-2xl p-8 section-fade">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🌿', title: 'Эко-средства', desc: 'Безопасно для детей и животных' },
              { icon: '⚡', title: 'Быстро сохнет', desc: '2–4 часа до полного высыхания' },
              { icon: '🚗', title: 'Выезд на дом', desc: 'Без вывоза мебели из квартиры' },
              { icon: '✅', title: 'Гарантия', desc: 'Переделаем бесплатно если не понравится' },
            ].map((b) => (
              <div key={b.title} className="flex items-start gap-4">
                <span className="text-3xl">{b.icon}</span>
                <div>
                  <p className="font-semibold text-white mb-1">{b.title}</p>
                  <p className="text-sm text-slate-400">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
