'use client'
import { useState, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin2024'

interface Order {
  id: string
  name: string
  phone: string
  service: string
  message: string
  date: string
  status: 'new' | 'confirmed' | 'done' | 'cancelled'
  createdAt: string
}

interface Photo {
  id: string
  title: string
  beforeUrl: string
  afterUrl: string
  category: string
  createdAt: string
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  new: { label: 'Новая', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30' },
  confirmed: { label: 'Подтверждена', color: 'text-brand-400 bg-brand-400/10 border-brand-400/30' },
  done: { label: 'Выполнена', color: 'text-accent-400 bg-accent-400/10 border-accent-400/30' },
  cancelled: { label: 'Отменена', color: 'text-red-400 bg-red-400/10 border-red-400/30' },
}

const CATEGORIES = ['Диван', 'Угловой диван', 'Ковёр', 'Кресло', 'Матрас', 'Стул', 'Подушка', 'Другое']

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [activeTab, setActiveTab] = useState<'orders' | 'photos'>('orders')

  // Orders state
  const [orders, setOrders] = useState<Order[]>([])
  const [ordersLoading, setOrdersLoading] = useState(false)

  // Photos state
  const [photos, setPhotos] = useState<Photo[]>([])
  const [photosLoading, setPhotosLoading] = useState(false)
  const [addingPhoto, setAddingPhoto] = useState(false)
  const [newPhoto, setNewPhoto] = useState({
    title: '',
    category: 'Диван',
    beforeUrl: '',
    afterUrl: '',
  })
  const [uploadingBefore, setUploadingBefore] = useState(false)
  const [uploadingAfter, setUploadingAfter] = useState(false)
  const beforeInputRef = useRef<HTMLInputElement>(null)
  const afterInputRef = useRef<HTMLInputElement>(null)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setAuthed(true)
      sessionStorage.setItem('admin_auth', '1')
      loadOrders()
      loadPhotos()
    } else {
      toast.error('Неверный пароль')
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem('admin_auth') === '1') {
      setAuthed(true)
      loadOrders()
      loadPhotos()
    }
  }, [])

  const loadOrders = async () => {
    setOrdersLoading(true)
    try {
      const res = await fetch('/api/orders')
      setOrders(await res.json())
    } catch { toast.error('Ошибка загрузки заявок') }
    finally { setOrdersLoading(false) }
  }

  const loadPhotos = async () => {
    setPhotosLoading(true)
    try {
      const res = await fetch('/api/photos')
      setPhotos(await res.json())
    } catch { toast.error('Ошибка загрузки фото') }
    finally { setPhotosLoading(false) }
  }

  const updateOrderStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/orders?id=${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: status as Order['status'] } : o)))
      toast.success('Статус обновлён')
    } catch { toast.error('Ошибка обновления') }
  }

  const uploadImage = async (
    file: File,
    type: 'before' | 'after'
  ) => {
    if (type === 'before') setUploadingBefore(true)
    else setUploadingAfter(true)
    const formData = new FormData()
    formData.append('file', file)
    try {
      const res = await fetch('/api/photos/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.url) {
        setNewPhoto((p) => ({ ...p, [type === 'before' ? 'beforeUrl' : 'afterUrl']: data.url }))
        toast.success('Фото загружено')
      } else {
        toast.error('Ошибка загрузки')
      }
    } catch { toast.error('Ошибка загрузки') }
    finally {
      if (type === 'before') setUploadingBefore(false)
      else setUploadingAfter(false)
    }
  }

  const savePhoto = async () => {
    if (!newPhoto.title || !newPhoto.beforeUrl || !newPhoto.afterUrl) {
      toast.error('Заполните все поля и загрузите оба фото')
      return
    }
    try {
      const res = await fetch('/api/photos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPhoto),
      })
      const saved = await res.json()
      setPhotos((prev) => [saved, ...prev])
      setNewPhoto({ title: '', category: 'Диван', beforeUrl: '', afterUrl: '' })
      setAddingPhoto(false)
      toast.success('Работа добавлена!')
    } catch { toast.error('Ошибка сохранения') }
  }

  const deletePhoto = async (id: string) => {
    if (!confirm('Удалить эту работу?')) return
    try {
      await fetch(`/api/photos?id=${id}`, { method: 'DELETE' })
      setPhotos((prev) => prev.filter((p) => p.id !== id))
      toast.success('Удалено')
    } catch { toast.error('Ошибка удаления') }
  }

  // --- Login screen ---
  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark px-4">
        <div className="glass rounded-3xl p-10 w-full max-w-md border border-white/10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="font-display text-2xl font-bold text-white">Панель управления</h1>
            <p className="text-slate-500 text-sm mt-1">ЧистоМебель Admin</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400 transition-colors"
                autoFocus
              />
            </div>
            <button type="submit" className="w-full btn-primary py-3">
              <span>Войти</span>
            </button>
          </form>
        </div>
      </div>
    )
  }

  const newOrdersCount = orders.filter((o) => o.status === 'new').length

  // --- Admin dashboard ---
  return (
    <div className="min-h-screen bg-dark">
      {/* Top bar */}
      <div className="glass border-b border-white/5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <span className="font-display font-bold text-white">ЧистоМебель</span>
            <span className="text-slate-500 text-sm">/ Админ</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" target="_blank" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Сайт
            </a>
            <button
              onClick={() => { setAuthed(false); sessionStorage.removeItem('admin_auth') }}
              className="text-sm text-slate-400 hover:text-red-400 transition-colors"
            >
              Выйти
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Всего заявок', value: orders.length, icon: '📋', color: 'brand' },
            { label: 'Новых заявок', value: newOrdersCount, icon: '🔔', color: 'yellow' },
            { label: 'Выполнено', value: orders.filter((o) => o.status === 'done').length, icon: '✅', color: 'accent' },
            { label: 'Фото-работ', value: photos.length, icon: '📸', color: 'purple' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-5 border border-white/5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{stat.icon}</span>
                {stat.label === 'Новых заявок' && stat.value > 0 && (
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                )}
              </div>
              <p className="font-display text-3xl font-black gradient-text">{stat.value}</p>
              <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { key: 'orders', label: 'Заявки', count: newOrdersCount },
            { key: 'photos', label: 'Фото до/после', count: 0 },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as 'orders' | 'photos')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                activeTab === tab.key
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                  : 'glass-light text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="w-5 h-5 rounded-full bg-yellow-400 text-dark text-xs font-bold flex items-center justify-center">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* --- ORDERS TAB --- */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {ordersLoading && (
              <div className="text-center py-16 text-slate-500">
                <svg className="w-8 h-8 animate-spin mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Загрузка...
              </div>
            )}

            {!ordersLoading && orders.length === 0 && (
              <div className="text-center py-16 glass rounded-2xl border border-white/5">
                <p className="text-4xl mb-4">📭</p>
                <p className="text-slate-400 text-lg">Заявок пока нет</p>
                <p className="text-slate-600 text-sm mt-1">Новые заявки появятся здесь автоматически</p>
              </div>
            )}

            {orders.map((order) => (
              <div
                key={order.id}
                className={`glass rounded-2xl p-6 border transition-all ${
                  order.status === 'new' ? 'border-yellow-400/30' : 'border-white/5'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${STATUS_LABELS[order.status]?.color}`}>
                        {STATUS_LABELS[order.status]?.label}
                      </span>
                      {order.service && (
                        <span className="text-xs text-brand-400 bg-brand-400/10 border border-brand-400/20 px-3 py-1 rounded-full">
                          {order.service}
                        </span>
                      )}
                      <span className="text-xs text-slate-600">
                        {new Date(order.createdAt).toLocaleString('ru-RU', {
                          day: '2-digit', month: '2-digit', year: 'numeric',
                          hour: '2-digit', minute: '2-digit',
                        })}
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-slate-500 mb-0.5">Имя</p>
                        <p className="text-white font-medium">{order.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-0.5">Телефон</p>
                        <a href={`tel:${order.phone}`} className="text-brand-300 font-medium hover:text-brand-200">
                          {order.phone}
                        </a>
                      </div>
                      {order.date && (
                        <div>
                          <p className="text-xs text-slate-500 mb-0.5">Желаемое время</p>
                          <p className="text-white font-medium">
                            {new Date(order.date).toLocaleString('ru-RU', {
                              day: '2-digit', month: '2-digit',
                              hour: '2-digit', minute: '2-digit',
                            })}
                          </p>
                        </div>
                      )}
                      {order.message && (
                        <div className="col-span-full">
                          <p className="text-xs text-slate-500 mb-0.5">Комментарий</p>
                          <p className="text-slate-300 text-sm">{order.message}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Status selector */}
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(STATUS_LABELS).map(([key, val]) => (
                      <button
                        key={key}
                        onClick={() => updateOrderStatus(order.id, key)}
                        disabled={order.status === key}
                        className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all border ${
                          order.status === key
                            ? val.color + ' cursor-default'
                            : 'border-white/10 text-slate-500 hover:border-white/30 hover:text-slate-300'
                        }`}
                      >
                        {val.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --- PHOTOS TAB --- */}
        {activeTab === 'photos' && (
          <div>
            {/* Add photo button */}
            {!addingPhoto ? (
              <button
                onClick={() => setAddingPhoto(true)}
                className="btn-primary mb-6"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Добавить работу
                </span>
              </button>
            ) : (
              <div className="glass rounded-2xl p-6 border border-brand-400/30 mb-6">
                <h3 className="font-display text-xl font-bold text-white mb-6">Новая работа</h3>

                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Заголовок *</label>
                    <input
                      type="text"
                      value={newPhoto.title}
                      onChange={(e) => setNewPhoto((p) => ({ ...p, title: e.target.value }))}
                      placeholder="Угловой диван — удаление пятен"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Категория</label>
                    <select
                      value={newPhoto.category}
                      onChange={(e) => setNewPhoto((p) => ({ ...p, category: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-400 focus:outline-none text-sm"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c} className="bg-slate-900">{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Image uploads */}
                <div className="grid sm:grid-cols-2 gap-5 mb-6">
                  {/* Before */}
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Фото ДО *</label>
                    <div
                      className={`relative rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden ${
                        newPhoto.beforeUrl ? 'border-brand-400/40' : 'border-white/10 hover:border-brand-400/30'
                      }`}
                      style={{ minHeight: '160px' }}
                      onClick={() => beforeInputRef.current?.click()}
                    >
                      <input
                        ref={beforeInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) uploadImage(file, 'before')
                        }}
                      />
                      {newPhoto.beforeUrl ? (
                        <>
                          <img src={newPhoto.beforeUrl} alt="До" className="w-full h-40 object-cover" />
                          <div className="absolute top-2 left-2 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded-full">ДО</div>
                          <div className="absolute top-2 right-2 bg-brand-500 text-white text-xs px-2 py-1 rounded-full">✓ Загружено</div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-40 gap-2 text-slate-500">
                          {uploadingBefore ? (
                            <svg className="w-6 h-6 animate-spin text-brand-400" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                            </svg>
                          ) : (
                            <>
                              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span className="text-sm">Нажмите для загрузки фото ДО</span>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* After */}
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Фото ПОСЛЕ *</label>
                    <div
                      className={`relative rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden ${
                        newPhoto.afterUrl ? 'border-accent-400/40' : 'border-white/10 hover:border-accent-400/30'
                      }`}
                      style={{ minHeight: '160px' }}
                      onClick={() => afterInputRef.current?.click()}
                    >
                      <input
                        ref={afterInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) uploadImage(file, 'after')
                        }}
                      />
                      {newPhoto.afterUrl ? (
                        <>
                          <img src={newPhoto.afterUrl} alt="После" className="w-full h-40 object-cover" />
                          <div className="absolute top-2 left-2 bg-accent-500/90 text-white text-xs font-bold px-2 py-1 rounded-full">ПОСЛЕ</div>
                          <div className="absolute top-2 right-2 bg-accent-500 text-white text-xs px-2 py-1 rounded-full">✓ Загружено</div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-40 gap-2 text-slate-500">
                          {uploadingAfter ? (
                            <svg className="w-6 h-6 animate-spin text-accent-400" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                            </svg>
                          ) : (
                            <>
                              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span className="text-sm">Нажмите для загрузки фото ПОСЛЕ</span>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={savePhoto} className="btn-primary">
                    <span>Сохранить работу</span>
                  </button>
                  <button
                    onClick={() => {
                      setAddingPhoto(false)
                      setNewPhoto({ title: '', category: 'Диван', beforeUrl: '', afterUrl: '' })
                    }}
                    className="px-6 py-3 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all text-sm font-medium"
                  >
                    Отмена
                  </button>
                </div>
              </div>
            )}

            {/* Photos grid */}
            {photosLoading && (
              <div className="text-center py-16 text-slate-500">
                <svg className="w-8 h-8 animate-spin mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Загрузка...
              </div>
            )}

            {!photosLoading && photos.length === 0 && !addingPhoto && (
              <div className="text-center py-16 glass rounded-2xl border border-white/5">
                <p className="text-4xl mb-4">📸</p>
                <p className="text-slate-400 text-lg">Нет фотографий работ</p>
                <p className="text-slate-600 text-sm mt-1">Добавьте первую работу «До и После»</p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {photos.map((photo) => (
                <div key={photo.id} className="glass rounded-2xl overflow-hidden border border-white/5 group">
                  <div className="grid grid-cols-2 h-36">
                    <div className="relative overflow-hidden">
                      <img src={photo.beforeUrl} alt="До" className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-black/60 text-white text-xs font-bold px-2 py-0.5 rounded-full">ДО</div>
                    </div>
                    <div className="relative overflow-hidden">
                      <img src={photo.afterUrl} alt="После" className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-accent-500/90 text-white text-xs font-bold px-2 py-0.5 rounded-full">ПОСЛЕ</div>
                    </div>
                  </div>
                  <div className="p-4 flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs text-brand-400 font-medium">{photo.category}</span>
                      <p className="text-sm text-white font-medium mt-0.5">{photo.title}</p>
                      <p className="text-xs text-slate-600 mt-1">
                        {new Date(photo.createdAt).toLocaleDateString('ru-RU')}
                      </p>
                    </div>
                    <button
                      onClick={() => deletePhoto(photo.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg hover:bg-red-500/20 text-red-400 hover:text-red-300 flex-shrink-0"
                      title="Удалить"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
