import React from 'react'
import vscode from '../../assets/site-icons/vscode.svg'
import tailwind from '../../assets/site-icons/tailwind.svg'
import react from '../../assets/site-icons/react.svg'
import javascript from '../../assets/site-icons/javascript.svg'
import html from '../../assets/site-icons/html.svg'
import gitcircle from '../../assets/site-icons/git-circle.svg'
import figma from '../../assets/site-icons/figma.svg'
import css from '../../assets/site-icons/css.svg'
import next from '../../assets/site-icons/next.svg'
import firebase from '../../assets/site-icons/firebase.svg'
import python from "../../assets/site-icons/python.svg"
import cpp from "../../assets/site-icons/cpp_img.svg"
import excel from "../../assets/site-icons/excel.svg"
import powerbi from "../../assets/site-icons/powerbi.svg"
import flutter from "../../assets/site-icons/flutter.svg"
import docker from "../../assets/site-icons/docker.svg"
import mongodb from "../../assets/site-icons/mongodb.svg"
import snowflake from "../../assets/site-icons/snowflake.svg"
import swift from "../../assets/site-icons/swift.svg"
import photoshop from "../../assets/site-icons/photoshop.svg"
import illustrator from "../../assets/site-icons/illustrator.svg"
import audacity from "../../assets/site-icons/audacity.svg"
import fcp from "../../assets/site-icons/fcp.svg"

const skills = [
	{ image: python, name: 'Python' },
	{ image: cpp, name: 'C++' },
	{ image: javascript, name: 'Javascript' },
	{ image: photoshop, name: 'Photoshop' },
	{ image: illustrator, name: 'Illustrator' },
	{ image: mongodb, name: 'MongoDB' },
	{ image: figma, name: 'Figma' },
	{ image: audacity, name: 'Audacity' },
	{ image: snowflake, name: 'Snowflake' },
	{ image: fcp, name: 'Final Cut Pro' },
	{ image: powerbi, name: 'Power BI' },	
	{ image: html, name: 'HTML' },
	{ image: css, name: 'CSS' },
	{ image: excel, name: 'Excel' },
	{ image: react, name: 'React' },
	{ image: flutter, name: 'Flutter' },
	{ image: next, name: 'Next.js' },
	{ image: firebase, name: 'Firebase' },
	{ image: gitcircle, name: 'Git' },
	{ image: vscode, name: 'VSCode' },
]

const SkillsContent = () => {
	return (
		<div className='flex flex-col items-center justify-center md:h-full'>
			<h3 className='my-10 w-full px-5 text-center text-5xl tracking-wider text-skin-accent sm:text-7xl lg:text-9xl'>
				Things I'm good at!
			</h3>
			<div className='my-10 grid grid-cols-3 place-content-center gap-4 px-4 md:grid-cols-5 md:gap-8 lg:gap-12'>
				{skills.map((skill, index) => (
					<div
						key={index}
						className='mx-auto flex w-20 flex-col items-center justify-between rounded-2xl border border-themeborder bg-skin-panel p-3 text-center font-paragraph text-sm text-skin-base shadow-md shadow-black/10 md:w-36 md:text-base lg:text-xl'
					>
						<div className='flex items-center justify-center'>
							<img
								className='my-2 mx-auto w-full md:w-1/2 lg:w-3/4'
								src={skill.image}
								alt=''
								srcSet=''
							/>
						</div>
						<span className=''>{skill.name}</span>
					</div>
				))}
			</div>
		</div>
	)
}

export default SkillsContent
