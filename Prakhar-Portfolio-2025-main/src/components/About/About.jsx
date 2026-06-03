import React from 'react'
import Aboutbio from './Aboutbio'
const Portrait = '/portrait.png'

const About = () => {
	return (
		<div
			id='about'
			className='flex flex-col justify-center px-4 pt-20 md:pt-32 lg:pt-40'
		>
			<div className='mx-auto flex max-w-7xl flex-col-reverse items-center justify-center gap-12 lg:flex-row-reverse'>
				<div className='flex flex-col items-center justify-center md:w-1/2'>
					<h2 className='mx-auto my-5 w-fit px-5 text-center text-5xl tracking-wider text-skin-accent sm:text-7xl lg:text-9xl'>
						Get to know me
					</h2>
					<Aboutbio />
				</div>

				<img
					src={Portrait}
					alt='Portrait of Prakhar'
					className='mx-auto my-10 w-1/2 rounded-full border-4 border-skin-accent shadow-[0_0px_50px_-12px_rgba(245,158,11,0.3)] md:w-1/3 lg:w-1/4'
				/>
			</div>
		</div>
	)
}

export default About
