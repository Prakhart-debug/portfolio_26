import React, { useState } from 'react'
import { MenuToggle } from './menuToggle'
import { motion } from 'framer-motion'
import Socials from './Navsocials'
import ThemeToggle from './ThemeToggle'
import Close from '../../assets/site-icons/close.png'
const Logo = '/BF Logo Final.png'

const Navbar = () => {
	const [toggleMenu, setToggleMenu] = useState(false)
	const handleToggle = () => {
		setToggleMenu(!toggleMenu)
	}

	return (
		<motion.nav className='sticky top-0 z-50 border-b border-themeborder bg-skin-trans backdrop-blur-xl'>
			<div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8'>
				<MenuToggle toggle={handleToggle} isOpen={toggleMenu} />

				<ul className='hidden items-center gap-6 font-paragraph text-lg text-skin-base lg:flex'>
					<li>
						<a href='#home' className=''>
							<img className='w-10' src={Logo} alt='Prakhar logo' />
						</a>
					</li>
					<li>
						<a
							href='#about'
							className='hover:text-skin-accent active:text-skin-accent'
						>
							About
						</a>
					</li>
					<li>
						<a
							href='#skills'
							className='hover:text-skin-accent active:text-skin-accent '
						>
							Skills
						</a>
					</li>
					<li>
						<a
							href='#projects'
							className='hover:text-skin-accent active:text-skin-accent '
						>
							Projects
						</a>
					</li>
					<li>
						<a
							href='#contact'
							className='hover:text-skin-accent active:text-skin-accent '
						>
							Contact
						</a>
					</li>
				</ul>

				<div className='flex items-center gap-3'>
					<Socials />
					<ThemeToggle />
				</div>
				{toggleMenu && (
					<div className='fixed inset-0 z-40 bg-skin-bg/95 px-6 py-6 backdrop-blur-lg lg:hidden'>
						<div className='flex items-center justify-between'>
							<img className='w-9' src={Logo} alt='Prakhar logo' />
							<div className='flex items-center gap-3'>
								<ThemeToggle />
								<button
									type='button'
									onClick={() => setToggleMenu(false)}
									className='rounded-full border border-themeborder p-2 text-skin-base'
									aria-label='Close menu'
								>
									<img className='h-4 w-4' src={Close} alt='' aria-hidden='true' />
								</button>
							</div>
						</div>
						<ul className='mx-auto mt-16 flex h-[70vh] flex-col items-center justify-center gap-8 font-paragraph text-2xl text-skin-base'>
							<li className='hover:text-skin-accent'>
								<a href='#about' onClick={(e) => setToggleMenu(false)}>
									About
								</a>
							</li>
							<li className='hover:text-skin-accent'>
								<a href='#skills' onClick={() => setToggleMenu(false)}>
									Skills
								</a>
							</li>
							<li className='hover:text-skin-accent'>
								<a href='#projects' onClick={() => setToggleMenu(false)}>
									Projects
								</a>
							</li>
							<li className='hover:text-skin-accent'>
								<a href='#contact' onClick={() => setToggleMenu(false)}>
									{' '}
									Contact
								</a>
							</li>
						</ul>
					</div>
				)}
			</div>
		</motion.nav>
	)
}

export default Navbar
