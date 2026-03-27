'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
	const statsRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) =>
				entries.forEach(
					(e) => e.isIntersecting && e.target.classList.add('visible'),
				),
			{ threshold: 0.1 },
		)
		document
			.querySelectorAll('.section-fade')
			.forEach((el) => observer.observe(el))
		return () => observer.disconnect()
	}, [])

	return (
		<section className='relative min-h-screen flex items-center justify-center overflow-hidden'>
			{/* Background gradient mesh */}
			<div className='absolute inset-0'>
				<div className='absolute top-0 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl animate-float' />
				<div
					className='absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl animate-float'
					style={{ animationDelay: '3s' }}
				/>
				<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/5 rounded-full blur-3xl' />
			</div>

			{/* Grid pattern */}
			<div
				className='absolute inset-0 opacity-[0.03]'
				style={{
					backgroundImage: `linear-gradient(rgba(14,165,233,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.5) 1px, transparent 1px)`,
					backgroundSize: '60px 60px',
				}}
			/>

			<div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16'>
				<div className='grid lg:grid-cols-2 gap-12 items-center'>
					{/* Left content */}
					<div>
						{/* Badge */}
						<div className='inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 animate-fade-in'>
							<span className='w-2 h-2 rounded-full bg-accent-400 animate-pulse' />
							<span className='text-sm text-slate-300 font-medium'>
								Выезжаем по всему Минску и области
							</span>
						</div>

						<h1 className='font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 animate-fade-up'>
							Химчистка мебели{' '}
							<span className='gradient-text text-glow'>на дому</span>
							<br />
							<span className='text-3xl sm:text-4xl lg:text-5xl text-slate-200'>
								— как новая!
							</span>
						</h1>

						<p
							className='text-lg text-slate-400 leading-relaxed mb-8 max-w-lg animate-fade-up'
							style={{ animationDelay: '0.1s' }}
						>
							Профессиональное оборудование, экологичные средства, гарантия
							результата. Диваны, ковры, матрасы — без вывоза из квартиры.
						</p>

						{/* Price highlight */}
						<div
							className='flex flex-wrap gap-3 mb-10 animate-fade-up'
							style={{ animationDelay: '0.2s' }}
						>
							{[
								{ label: 'Диван', price: 'от 50 руб' },
								{ label: 'Ковёр', price: 'от 9 руб/м²' },
								{ label: 'Кресло', price: 'от 25 руб' },
							].map((item) => (
								<div
									key={item.label}
									className='glass-light rounded-xl px-4 py-2.5 flex items-center gap-2'
								>
									<span className='text-slate-400 text-sm'>{item.label}</span>
									<span className='text-brand-300 font-bold text-sm'>
										{item.price}
									</span>
								</div>
							))}
						</div>

						{/* CTA buttons */}
						<div
							className='flex flex-wrap gap-4 animate-fade-up'
							style={{ animationDelay: '0.3s' }}
						>
							<a href='#contact' className='btn-primary text-base'>
								<span className='flex items-center gap-2'>
									Заказать химчистку
									<svg
										className='w-5 h-5'
										fill='none'
										viewBox='0 0 24 24'
										stroke='currentColor'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M17 8l4 4m0 0l-4 4m4-4H3'
										/>
									</svg>
								</span>
							</a>
							<a
								href='tel:+375XXXXXXXXX'
								className='flex items-center gap-3 px-6 py-3.5 rounded-xl border border-slate-700 hover:border-brand-400 text-slate-200 hover:text-brand-300 font-semibold transition-all duration-300 text-base'
							>
								<svg
									className='w-5 h-5'
									fill='currentColor'
									viewBox='0 0 24 24'
								>
									<path d='M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z' />
								</svg>
								Позвонить
							</a>
						</div>
					</div>

					{/* Right — visual card */}
					<div
						className='relative animate-fade-in'
						style={{ animationDelay: '0.4s' }}
					>
						<div className='relative glass rounded-3xl p-8 glow-brand'>
							{/* Decorative corner */}
							<div className='absolute top-4 right-4 w-3 h-3 rounded-full bg-accent-400 animate-pulse' />
							<div
								className='absolute top-4 right-10 w-3 h-3 rounded-full bg-brand-400 animate-pulse'
								style={{ animationDelay: '0.5s' }}
							/>
							<div className='absolute top-4 right-16 w-3 h-3 rounded-full bg-slate-600' />

							{/* Illustration area */}
							<div className='relative bg-gradient-to-br from-brand-900/40 to-dark rounded-2xl p-6 mb-6 overflow-hidden'>
								<div className='absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent' />
								{/* Sofa SVG illustration */}
								<svg viewBox='0 0 400 220' className='w-full h-auto'>
									{/* Floor */}
									<rect
										x='20'
										y='190'
										width='360'
										height='8'
										rx='4'
										fill='#1e3a5f'
										opacity='0.5'
									/>
									{/* Sofa body */}
									<rect
										x='60'
										y='120'
										width='280'
										height='80'
										rx='16'
										fill='#1e3a5f'
									/>
									<rect
										x='60'
										y='120'
										width='280'
										height='80'
										rx='16'
										fill='url(#sofaGrad)'
										opacity='0.8'
									/>
									{/* Cushions */}
									<rect
										x='75'
										y='125'
										width='120'
										height='65'
										rx='12'
										fill='#1a4a7a'
										opacity='0.9'
									/>
									<rect
										x='205'
										y='125'
										width='120'
										height='65'
										rx='12'
										fill='#1a4a7a'
										opacity='0.9'
									/>
									{/* Backrest */}
									<rect
										x='60'
										y='80'
										width='280'
										height='50'
										rx='14'
										fill='#163d6b'
									/>
									<rect
										x='60'
										y='80'
										width='280'
										height='50'
										rx='14'
										fill='url(#backGrad)'
										opacity='0.7'
									/>
									{/* Arms */}
									<rect
										x='40'
										y='95'
										width='35'
										height='95'
										rx='14'
										fill='#1e3a5f'
									/>
									<rect
										x='325'
										y='95'
										width='35'
										height='95'
										rx='14'
										fill='#1e3a5f'
									/>
									{/* Legs */}
									<rect
										x='80'
										y='190'
										width='12'
										height='20'
										rx='4'
										fill='#0f2a4a'
									/>
									<rect
										x='308'
										y='190'
										width='12'
										height='20'
										rx='4'
										fill='#0f2a4a'
									/>
									{/* Shine effect */}
									<ellipse
										cx='145'
										cy='90'
										rx='60'
										ry='12'
										fill='white'
										opacity='0.04'
									/>
									{/* Sparkles - clean effect */}
									<g opacity='0.9'>
										<circle cx='280' cy='60' r='4' fill='#38bdf8' />
										<path
											d='M280 50 L280 70 M270 60 L290 60'
											stroke='#38bdf8'
											strokeWidth='2'
											strokeLinecap='round'
										/>
										<circle cx='320' cy='45' r='3' fill='#10b981' />
										<path
											d='M320 38 L320 52 M313 45 L327 45'
											stroke='#10b981'
											strokeWidth='1.5'
											strokeLinecap='round'
										/>
										<circle
											cx='100'
											cy='55'
											r='3'
											fill='#38bdf8'
											opacity='0.6'
										/>
										<path
											d='M100 49 L100 61 M94 55 L106 55'
											stroke='#38bdf8'
											strokeWidth='1.5'
											strokeLinecap='round'
											opacity='0.6'
										/>
									</g>
									<defs>
										<linearGradient
											id='sofaGrad'
											x1='0%'
											y1='0%'
											x2='100%'
											y2='100%'
										>
											<stop
												offset='0%'
												stopColor='#0ea5e9'
												stopOpacity='0.15'
											/>
											<stop
												offset='100%'
												stopColor='#10b981'
												stopOpacity='0.05'
											/>
										</linearGradient>
										<linearGradient
											id='backGrad'
											x1='0%'
											y1='0%'
											x2='0%'
											y2='100%'
										>
											<stop offset='0%' stopColor='#0ea5e9' stopOpacity='0.1' />
											<stop offset='100%' stopColor='transparent' />
										</linearGradient>
									</defs>
								</svg>
							</div>

							{/* Stats row */}
							<div className='grid grid-cols-3 gap-4' ref={statsRef}>
								{[
									{ num: '500+', label: 'Клиентов' },
									{ num: '3 года', label: 'На рынке' },
									{ num: '100%', label: 'Гарантия' },
								].map((stat) => (
									<div key={stat.label} className='text-center'>
										<p className='font-display text-2xl font-bold gradient-text'>
											{stat.num}
										</p>
										<p className='text-xs text-slate-500 mt-0.5'>
											{stat.label}
										</p>
									</div>
								))}
							</div>
						</div>

						{/* Floating badge */}
						<div className='absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 shadow-xl'>
							<div className='flex items-center gap-2'>
								<div className='w-8 h-8 rounded-full bg-accent-500/20 flex items-center justify-center'>
									<svg
										className='w-4 h-4 text-accent-400'
										fill='currentColor'
										viewBox='0 0 24 24'
									>
										<path d='M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z' />
									</svg>
								</div>
								<div>
									<p className='text-xs text-slate-400'>Рейтинг клиентов</p>
									<p className='text-sm font-bold text-white'>4.9 / 5.0</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Scroll indicator */}
			<div className='absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 animate-bounce'>
				<span className='text-xs tracking-widest uppercase'>Прокрутите</span>
				<svg
					className='w-5 h-5'
					fill='none'
					viewBox='0 0 24 24'
					stroke='currentColor'
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M19 9l-7 7-7-7'
					/>
				</svg>
			</div>
		</section>
	)
}
