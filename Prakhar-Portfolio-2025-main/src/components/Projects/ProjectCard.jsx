import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const tabs = [
	{ id: 'details', label: 'Details' },
	{ id: 'stack', label: 'Tech Stack' },
	{ id: 'links', label: 'Links' },
]

const ProjectCard = ({ title, stack, liveUrl, repoUrl, image, summary, liveLabel, repoLabel }) => {
	const [activeTab, setActiveTab] = useState('details')

	return (
		<article className='overflow-hidden rounded-3xl border border-themeborder bg-skin-panel shadow-xl shadow-black/10'>
			<img className='h-72 w-full object-cover md:h-80' src={image} alt={title} />

			<div className='space-y-5 p-5 md:p-6'>
				<div className='space-y-2'>
					<h4 className='font-paragraph text-2xl font-semibold text-skin-base md:text-3xl'>
						{title}
					</h4>
					<div className='flex flex-wrap gap-2'>
						{stack.map((item) => (
							<span
								key={item}
								className='rounded-full border border-themeborder bg-skin-bg px-3 py-1 text-xs font-medium text-skin-base/80 md:text-sm'
							>
								{item}
							</span>
						))}
					</div>
				</div>

				<div className='rounded-2xl border border-themeborder bg-skin-bg'>
					<div className='grid grid-cols-3 border-b border-themeborder text-sm font-medium text-skin-base md:text-base'>
						{tabs.map((tab) => (
							<button
								key={tab.id}
								type='button'
								onClick={() => setActiveTab(tab.id)}
								className={`relative px-3 py-3 transition ${
									activeTab === tab.id
										? 'text-skin-accent'
										: 'text-skin-base/70 hover:text-skin-base'
								}`}
							>
								{tab.label}
								{activeTab === tab.id && (
									<motion.span
										layoutId={`project-tab-indicator-${title}`}
										className='absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-skin-accent'
									/>
								)}
							</button>
						))}
					</div>

					<div className='p-5 md:p-6'>
						<AnimatePresence mode='wait'>
							<motion.div
								key={activeTab}
								initial={{ opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -8 }}
								transition={{ duration: 0.2 }}
							>
								{activeTab === 'details' && (
									<p className='font-paragraph text-base leading-7 text-skin-base/85 md:text-lg'>
										{summary}
									</p>
								)}

								{activeTab === 'stack' && (
									<div className='flex flex-wrap gap-3'>
										{stack.map((item) => (
											<span
												key={item}
												className='rounded-full bg-skin-muted px-3 py-2 text-sm text-skin-base md:text-base'
											>
												{item}
											</span>
										))}
									</div>
								)}

								{activeTab === 'links' && (
									<div className='flex flex-col gap-3 sm:flex-row'>
										{liveUrl && (
											<a
												className='inline-flex items-center justify-center rounded-xl bg-skin-accent px-4 py-3 font-medium text-skin-inverted transition hover:bg-skin-accentMute'
												target='_blank'
												rel='noreferrer'
												href={liveUrl}
											>
												{liveLabel}
											</a>
										)}
										{repoUrl ? (
											<a
												className='inline-flex items-center justify-center rounded-xl border border-themeborder px-4 py-3 font-medium text-skin-base transition hover:border-bordermain hover:text-skin-accent'
												target='_blank'
												rel='noreferrer'
												href={repoUrl}
											>
												{repoLabel}
											</a>
										) : (
											<span className='inline-flex items-center justify-center rounded-xl border border-dashed border-themeborder px-4 py-3 font-medium text-skin-base/50'>
												{repoLabel} unavailable
											</span>
										)}
									</div>
								)}
							</motion.div>
						</AnimatePresence>
					</div>
				</div>
			</div>
		</article>
	)
}

export default ProjectCard
