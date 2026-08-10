import { useState } from 'react'
import Section from '../Components/Section'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { faUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { CiGlobe, CiMobile1 } from "react-icons/ci";
import { FaCode } from "react-icons/fa6";

import TerminalCard from '../Components/TerminalCard';
import { projects } from '../data/projects';

type Project = {
    id: number;
    type: string;
    title: string;
    slug: string;
    desc: string;
    tech: string[];
    feature: string[];
    image: string;
    link: { demo: string; github: string };
};

export default function Projects() {
    const [filter, setFilter] = useState("All")
    const [visibleProjects, setVisibleProjects] = useState(4);
   
    const filteredProjects = filter === 'All' ? projects : projects.filter((project) => project.type === filter)

    const handleSeeMore = () => {
        setVisibleProjects((prev) => prev + 4);
    }

    const handleFilterProject = (type: string) => {
        setFilter(type)
        setVisibleProjects(4)
    }


    return (
        <Section
            title='Projects'
            children={
                <div>
                    <ul className='flex items-center gap-5 mb-10 justify-center'>
                        <li onClick={() => handleFilterProject('All')} className={`cursor-pointer px-4 py-3  rounded-md group transition-all duration-500  flex items-center gap-2 ${(filter === 'All' ? 'bg-gradient-to-r from-blue-600 to-teal-500  text-white border-none ' : 'text-teal-500  border border-teal-500 hover:bg-gradient-to-r from-blue-600 to-teal-500  hover:text-white hover:-translate-y-2  hover:border-none hover:shadow-md hover:shadow-teal-400/50')} `}>
                            <FaCode className={`md:block hidden duration-500 ${filter === 'All' ? 'text-white' : 'text-teal-500 group-hover:text-white'}`} />
                            <p>All</p>
                        </li>
                        <li onClick={() => handleFilterProject('Website')} className={`cursor-pointer px-4 py-3  rounded-md group transition-all duration-500  flex items-center gap-2 ${(filter === 'Website' ? 'bg-gradient-to-r from-blue-600 to-teal-500  text-white border-none ' : 'text-teal-500  border border-teal-500 hover:bg-gradient-to-r from-blue-600 to-teal-500  hover:text-white hover:-translate-y-2  hover:border-none hover:shadow-md hover:shadow-teal-400/50')} `}>
                            <CiGlobe className={`md:block hidden duration-500 ${filter === 'Website' ? 'text-white' : 'text-teal-500 group-hover:text-white'}`} />
                            <p>Website</p>
                        </li>
                        <li onClick={() => handleFilterProject('Mobile')} className={`cursor-pointer px-4 py-3  rounded-md group transition-all duration-500  flex items-center gap-2 ${(filter === 'Mobile' ? 'bg-gradient-to-r from-blue-600 to-teal-500  text-white border-none ' : 'text-teal-500  border border-teal-500 hover:bg-gradient-to-r from-blue-600 to-teal-500  hover:text-white hover:-translate-y-2  hover:border-none hover:shadow-md hover:shadow-teal-400/50')} `}>
                            <CiMobile1 className={`md:block hidden duration-500 ${filter === 'Mobile' ? 'text-white' : 'text-teal-500 group-hover:text-white'}`} />
                            <p>Mobile</p>
                        </li>
                    </ul>
                    <div className={`grid ${(filteredProjects.length > 0) ? 'md:grid-cols-2 grid-cols-1' : ' grid-cols-1'} gap-8`}>
                        {
                            (filteredProjects.length > 0) ?
                                filteredProjects.slice(0, visibleProjects).map((item: Project) => (
                                    <TerminalCard
                                        key={item.id}
                                        pathTitle={`projects/${item.slug}`}
                                        children={
                                            <>
                                                <div className='h-60 w-full mb-5 flex items-center justify-center bg-gray-900/40 rounded-lg p-2 border border-gray-700'>
                                                    <img
                                                        src={item.image}
                                                        alt={item.title}
                                                        className='max-h-full max-w-full rounded object-contain hover:scale-105 transition-transform duration-500'
                                                    />
                                                </div>
                                                <div className='md:flex items-center justify-between '>
                                                    <p className='text-white md:text-2xl font-bold text-xl'>{item.title}</p>
                                                    <div className="flex items-center gap-3 md:mt-0 mt-5">
                                                        <CiGlobe className="md:text-xl text-base text-teal-500 " />
                                                        <p className='md:text-xl text-base text-teal-500'>{item.type}</p>
                                                    </div>
                                                </div>
                                                <div className='text-white text-justify leading-8 mt-4 md:text-base text-sm'>
                                                    <p>{item.desc}</p>
                                                </div>
                                                <ul className="flex flex-wrap items-center gap-4 my-5 text-blue-500 md:text-base text-sm">
                                                    {item.feature.map((feature, index)=> (
                                                        <li key={index} className="text-sm flex items-center gap-4 after:content-['•'] last:after:hidden">{feature}</li>
                                                    ))}
                                                  
                                                </ul>
                                                <ul className="flex items-center gap-4 my-5 flex-wrap ">
                                                    {item.tech.map((tech, index) => (
                                                        <li key={index} className="bg-[#171f33] text-white px-4 py-3 rounded-md md:text-base text-sm">{tech}</li>
                                                    ))}
                                                </ul>
                                                {
                                                    (item.link.demo || item.link.github) && (
                                                        <div className='mt-auto flex items-center text-white gap-10  border-t-1 pt-4 border-gray-400'>
                                                            {item.link.demo && (
                                                                <div className='flex items-center gap-2 group '>
                                                                    <a href={item.link.demo} target='_blank' className='block group-hover:text-teal-400 duration-500 group-hover:font-semibold md:lg:xl:text-base text-sm'>View Website</a>
                                                                    <span className='hidden md:block'>
                                                                        <FontAwesomeIcon
                                                                            icon={faUpRightFromSquare}
                                                                            className='group-hover:text-teal-400 duration-500'
                                                                        />
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {item.link.github && (
                                                                <div className='flex items-center gap-2 group '>
                                                                    <a href={item.link.github} target='_blank' className='block group-hover:text-teal-400 duration-500 group-hover:font-semibold md:lg:xl:text-base text-sm'>View Repository</a>
                                                                    <span className='hidden md:block'>
                                                                        <FontAwesomeIcon
                                                                            icon={faGithub}
                                                                            className='group-hover:text-teal-400 duration-500'
                                                                        />
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}
                                            </>
                                        }
                                    />

                                ))
                                :
                                <TerminalCard
                                    pathTitle='projects'
                                    children={
                                        <>
                                            <p className="text-white text-center">No projects found</p>
                                        </>
                                    }
                                />

                        }

                    </div>
                    {
                        (filteredProjects.length > 4 && visibleProjects <= filteredProjects.length) && (
                            <button className='text-center text-white block mt-10 sm:w-1/2 md:w-1/2 xl:w-1/4 mx-auto bg-gradient-to-r from-blue-600 to-teal-500  px-6 py-3 rounded-md transition-all hover:-translate-y-2 hover:shadow-md hover:shadow-teal-400/50 duration-500 hover:font-semibold' onClick={handleSeeMore} >See More Projects</button>
                        )
                    }
                </div>

            }
        />
    )
}
