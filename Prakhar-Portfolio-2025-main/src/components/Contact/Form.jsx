import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { useTheme } from '../../context/ThemeContext'

import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Form = () => {
	const { theme } = useTheme()
	const success = () => toast('Message sent successfully!')
	const fail = () => toast('Uh oh! Something went wrong!')

	const [formData, setFormData] = useState({
		user_name: '',
		user_email: '',
		message: '',
	})

	const contactForm = useRef()

	function handleChange(event) {
		setFormData((prevFormData) => ({
			...prevFormData,
			[event.target.name]: event.target.value,
		}))
	}

	function handleSubmit(event) {
		event.preventDefault()

		// Validation checks
		if (formData.user_name.trim() === '') {
			toast.error('Name is required')
			return
		}

		const emailPattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i
		if (!emailPattern.test(formData.user_email)) {
			toast.error('Invalid email address')
			return
		}

		if (formData.message.trim() === '') {
			toast.error('Message is required')
			return
		}

		// Send email with EmailJS
		emailjs
			.sendForm(
				'service_qes0prs', // replace with your actual service ID
				'template_c4cdr38', // replace with your template ID
				contactForm.current,
				'ymodW8CiJl4tcZPPy' // replace with your public key
			)
			.then(
				(result) => {
					success()
					// Reset form fields
					setFormData({ user_name: '', user_email: '', message: '' })
				},
				(error) => {
					fail()
				}
			)
	}

	return (
		<form className="font-paragraph" ref={contactForm} onSubmit={handleSubmit}>
			<div className="mx-auto flex flex-col items-center justify-evenly text-skin-base">
				<input
					type="text"
					placeholder="Name"
					onChange={handleChange}
					name="user_name"
					value={formData.user_name}
					className="mx-auto mb-6 block w-96 rounded-xl border border-themeborder bg-skin-panel p-4 outline-none transition placeholder:text-skin-base/50 focus:border-bordermain lg:w-[40rem] lg:text-2xl"
				/>
				<input
					type="text"
					placeholder="Email Address"
					onChange={handleChange}
					name="user_email"
					value={formData.user_email}
					className="mx-auto mb-6 block w-96 rounded-xl border border-themeborder bg-skin-panel p-4 outline-none transition placeholder:text-skin-base/50 focus:border-bordermain lg:w-[40rem] lg:text-2xl"
				/>
				<textarea
					placeholder="Message"
					onChange={handleChange}
					name="message"
					value={formData.message}
					className="mx-auto mb-6 block h-64 w-96 rounded-xl border border-themeborder bg-skin-panel p-4 outline-none transition placeholder:text-skin-base/50 focus:border-bordermain lg:w-[40rem] lg:text-2xl"
				/>
				<motion.button
					whileHover={{ scale: 1.1 }}
					whileTap={{
						rotate: [0, -5, 5, -5, 5, 0],
						transition: { ease: 'easeInOut', duration: 0.3 },
					}}
					className="mx-auto block w-full rounded-xl bg-skin-accent px-8 py-3 text-xl font-bold text-skin-inverted hover:bg-skin-accentMute hover:text-skin-inverted lg:py-4 lg:text-4xl"
					type="submit"
				>
					Send!
				</motion.button>
			</div>
			<ToastContainer
				position="bottom-center"
				autoClose={5000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				rtl={false}
				pauseOnFocusLoss
				draggable
				pauseOnHover
				theme={theme}
			/>
		</form>
	)
}

export default Form
