import { motion } from 'framer-motion'
import Git from '../../assets/site-icons/git.png'
import Download from '../../assets/site-icons/download.png'
import Linkedin from '../../assets/site-icons/linkedin.png'
const PrakharResume = '/Prakhar Resume.pdf'

const wobble = {
	scale: [1, 1.1, 1.05, 1.1, 1],
	rotate: [0, -3, 3, -3, 0],
	transition: {
		scale: {
			times: [0, 0.2, 0.4, 0.6, 1],
			duration: 0.5,
		},
		rotate: {
			times: [0, 0.2, 0.4, 0.6, 1],
			duration: 0.5,
		},
	},
}
const Navsocials = () => {
	return (
		<div className='flex items-center gap-1'>
			<a href={PrakharResume} download>
				<motion.img
					className='h-8 w-8'
					whileHover={wobble}
					src={Download}
					alt='download logo'
					srcSet=''
				/>
			</a>
			<a href='https://github.com/Prakhart-debug' target='_blank' rel='noreferrer'>
				<motion.img
					className='h-8 w-8'
					whileHover={wobble}
					src={Git}
					alt='Github Logo'
					srcSet=''
				/>
			</a>
			<a
				href='https://www.linkedin.com/in/prakhar-tripathi-9729a7141/'
				target='_blank'
				rel='noreferrer'
			>
				<motion.img
					className='h-8 w-8'
					whileHover={wobble}
					src={Linkedin}
					alt='Linkedin Logo'
					srcSet=''
				/>
			</a>
		</div>
	)
}

export default Navsocials
