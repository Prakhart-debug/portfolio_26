import React from 'react'
import ProjectCard from './ProjectCard'
import projectData from '../../projectData'

const Projects = () => {
	return (
		<div
			id='projects'
			className='flex flex-col items-center justify-center px-4 py-20 md:py-32'
		>
			<div className='mx-auto max-w-7xl'>
				<h3 className='mx-auto mb-4 text-5xl tracking-wider text-skin-accent md:text-7xl lg:text-9xl'>
					Projects
				</h3>
				<p className='max-w-3xl font-paragraph text-lg text-skin-base/80 md:text-2xl'>
					A few projects that show the range of what I build. The data lives in one
					file, so adding a project only requires updating the array.
				</p>
			</div>
			<div className='mx-auto mt-12 grid w-full max-w-7xl place-items-stretch gap-8 lg:grid-cols-2'>
				{projectData.map((project) => (
					<ProjectCard
						key={project.id}
						title={project.title}
						stack={project.stack}
						liveUrl={project.liveUrl}
						repoUrl={project.repoUrl}
						image={project.image}
						summary={project.summary}
						liveLabel={project.liveLabel}
						repoLabel={project.repoLabel}
					/>
				))}
			</div>
		</div>
	)
}

export default Projects
