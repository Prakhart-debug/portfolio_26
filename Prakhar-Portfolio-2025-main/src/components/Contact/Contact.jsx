import React from 'react'
import Form from './Form'

const Contact = () => {
	return (
		<div
			id='contact'
			className='mx-auto my-20 flex max-w-7xl flex-col items-center justify-evenly gap-10 px-4 lg:flex-row'
		>
			<h3 className='text-center text-5xl tracking-wider text-skin-accent sm:text-7xl md:w-96 lg:text-9xl'>
				Don't be shy!
			</h3>
			<Form />
		</div>
	)
}

export default Contact
