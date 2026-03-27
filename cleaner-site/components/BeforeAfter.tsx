'use client'
import { useState, useEffect } from 'react'

interface Photo {
  id: string
  title: string
  beforeUrl: string
  afterUrl: string
  category: string
}

// Placeholder SVG data URLs for demo
const PLACEHOLDER_BEFORE = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%231a2a3a'/%3E%3Ctext x='300' y='180' text-anchor='middle' fill='%23475569' font-size='20' font-family='sans-serif'%3EФото ДО%3C/text%3E%3Ctext x='300' y='220' text-anchor='middle' fill='%23334155' font-size='14' font-family='sans-serif'%3EЗагружается...%3C/text%3E%3Ccircle cx='300' cy='290' r='30' fill='%23334155' opacity='0.5'/%3E%3Cpath d='M285 290 L300 270 L315 290 M300 270 L300 310' stroke='%23475569' stroke-width='2' fill='none'/%3E%3C/svg%3E`
const PLACEHOLDER_AFTER = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%230f2a1a'/%3E%3Ctext x='300' y='180' text-anchor='middle' fill='%2322c55e' font-size='20' font-family='sans-serif'%3EФото ПОСЛЕ%3C/text%3E%3Ctext x='300' y='220' text-anchor='middle' fill='%23166534' font-size='14' font-family='sans-serif'%3EЧисто и свежо!%3C/text%3E%3Ccircle cx='300' cy='290' r='30' fill='%23166534' opacity='0.5'/%3E%3Cpath d='M285 295 L295 305 L315 280' stroke='%2322c55e' stroke-width='3' fill='none' stroke-linecap='round'/%3E%3C/svg%3E`

const defaultPhotos: Photo[] = [
  { id: '1', title: 'Угловой диван — удаление пятен от кофе', beforeUrl: PLACEHOLDER_BEFORE, afterUrl: PLACEHOLDER_AFTER, category: 'Диван' },
  { id: '2', title: 'Ковёр 2×3 м — восстановление цвета', beforeUrl: PLACEHOLDER_BEFORE, afterUrl: PLACEHOLDER_AFTER, category: 'Ковёр' },
  { id: '3', title: 'Кресло — чистка после животных', beforeUrl: PLACEHOLDER_BEFORE, afterUrl: PLACEHOLDER_AFTER, category: 'Кресло' },
  { id: '4', title: 'Матрас — обеззараживание', beforeUrl: PLACEHOLDER_BEFORE, afterUrl: PLACEHOLDER_AFTER, category: 'Матрас' },
  { id: '5', title: 'Диван — удаление запаха', beforeUrl: PLACEHOLDER_BEFORE, afterUrl: PLACEHOLDER_AFTER, category: 'Диван' },
  { id: '6', title: 'Стулья — кухонный комплект', beforeUrl: PLACEHOLDER_BEFORE, afterUrl: PLACEHOLDER_AFTER, category: 'Стул' },
]

function BeforeAfterCard({ photo }: { photo: Photo }) {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left
    const pct = Math.min(100, Math.max(0, (x / rect.width) * 100))
    setSliderPos(pct)
  }

  return (
    <div className="glass rounded-2xl overflow-hidden group">
      <div
        className="relative w-full h-56 sm:h-64 cursor-col-resize select-none overflow-hidden"
        onMouseMove={(e) => isDragging && handleMove(e.clientX, e.currentTarget.getBoundingClientRect())}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchMove={(e) => {
          const t = e.touches[0]
          handleMove(t.clientX, e.currentTarget.getBoundingClientRect())
        }}
      >
        {/* After image (full width background) */}
        <img
          src={photo.afterUrl}
          alt={`После: ${photo.title}`}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before image (clipped left side) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={photo.beforeUrl}
            alt={`До: ${photo.title}`}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ width: `${10000 / sliderPos}%`, maxWidth: 'none' }}
          />
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">
          ДО
        </div>
        <div className="absolute top-3 right-3 bg-accent-500/90 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">
          ПОСЛЕ
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)] z-10"
          style={{ left: `${sliderPos}%` }}
        />

        {/* Handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-xl border-2 border-brand-400 z-20 flex items-center justify-center cursor-col-resize"
          style={{ left: `${sliderPos}%` }}
        >
          <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
          </svg>
        </div>

        {/* Hint on hover */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          ← Потяните →
        </div>
      </div>

      <div className="p-4">
        <span className="text-xs text-brand-400 font-semibold uppercase tracking-wider">{photo.category}</span>
        <p className="text-sm text-slate-300 mt-1 font-medium">{photo.title}</p>
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  const [photos, setPhotos] = useState<Photo[]>(defaultPhotos)
  const [filter, setFilter] = useState('Все')

  useEffect(() => {
    // Load photos from API
    fetch('/api/photos')
      .then((r) => r.json())
      .then((data: Photo[]) => {
        if (data && data.length > 0) setPhotos(data)
      })
      .catch(() => {})
  }, [])

  const categories = ['Все', ...Array.from(new Set(photos.map((p) => p.category)))]
  const filtered = filter === 'Все' ? photos : photos.filter((p) => p.category === filter)

  return (
    <section id="before-after" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 section-fade">
          <span className="inline-block text-accent-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Наши работы
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-6">
            <span className="gradient-text">До</span> и{' '}
            <span className="gradient-text">после</span> чистки
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Тяните слайдер, чтобы увидеть разницу. Реальные работы наших мастеров.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 section-fade">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === cat
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                  : 'glass-light text-slate-400 hover:text-white hover:border-brand-400/30 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((photo, i) => (
            <div key={photo.id} className="section-fade" style={{ animationDelay: `${i * 0.1}s` }}>
              <BeforeAfterCard photo={photo} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <p className="text-xl">Фотографии появятся здесь</p>
            <p className="text-sm mt-2">Администратор добавит их в разделе управления</p>
          </div>
        )}
      </div>
    </section>
  )
}
