import profile from "../assets/image/profile.webp"
import useTypeWriter from "../hooks/useTypewriter"
export default function Header() {
    const { displayText } = useTypeWriter({ text: "Noval", speed: 200, enabled: true })
    return (
        <div className=' md:p-10 md:pt-36 pt-20 md:mb-56 mb-44 md:flex items-center justify-center gap-10'>
            <div>
                <div className='text-start' data-aos="fade-up">
                    <h1 className='md:text-6xl  text-3xl text-white mb-3 italic'>Halo, saya <span className='bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-teal-500 font-bold '>{displayText}</span>
                        <span className="ml-1 animate-pulse text-teal-500">_</span>

                    </h1>
                    <h2 className='md:text-4xl text-base text-teal-500 my-5 font-bold' >Mobile Developer</h2>
                    <h2 className='md:text-2xl text-sm text-gray-400 mt-3' >Mahasiswa Informatika yang berfokus pada aplikasi mobile, dengan pengalaman membangun sistem web.</h2>
                </div>
                <div className="flex items-center gap-5 mt-10" data-aos="fade-up">

                    <a href="#projects" className='text-center text-white block  bg-gradient-to-r from-blue-600 to-teal-500  md:px-6 px-4 py-3 rounded-md transition-all hover:-translate-y-2 hover:shadow-md hover:shadow-teal-400/50 duration-500 hover:font-semibold md:text-base  text-sm'>Lihat Proyek Saya</a>
                    {/* <a href="" className='text-center text-white block  border border-teal-500 md:px-6 px-4 py-3 rounded-md transition-all hover:bg-gradient-to-r from-blue-600 to-teal-500  hover:-translate-y-2 hover:shadow-md hover:shadow-teal-400/50 duration-500 hover:font-semibold md:text-base  text-sm'>Download My CV</a> */}

                </div>
            </div>
            <div className="md:w-[66%]" data-aos="zoom-in">
                <img src={profile} className="md:w-full w-56 mx-auto md:mt-0 mt-10" />
            </div>

        </div>
    )
}

