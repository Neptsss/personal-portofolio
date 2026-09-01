import useTypeWriter from '../hooks/useTypewriter'
import Section from '../Components/Section'
import TerminalCard from '../Components/TerminalCard'
import TerminalText from '../Components/TerminalText'

interface AboutProps {
    activeSection: string
}

export default function About({ activeSection }: AboutProps) {
    const { isDone, displayText, isTyping } = useTypeWriter({
        text: "cat about.txt",
        speed: 150,
        delay: 600, enabled: activeSection === 'about', 
    })
    return (
        <Section
            title='About'
            children={
                <div className="md:max-w-5xl md:mx-auto">
                    <TerminalCard
                        children={
                            <>
                                <TerminalText command={displayText} type='command' style='md:text-base text-sm' isTyping={isTyping} />
                                <div className={`grid transition-all duration-300 ease-in-out ${isDone ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                                    <div className='overflow-hidden'>
                                        <p className='text-white text-left leading-relaxed text-sm md:text-base '>
                                            I am an Informatics student passionate about software development, with a particular interest in web and mobile development. I enjoy turning ideas into practical applications and learning through hands-on projects. With experience in web development, I continue to build my skills in both web and mobile development while exploring new technologies and looking for new problems to solve.

                                        </p>
                                    </div>
                                </div>
                                {
                                    isDone && (
                                        <TerminalText command='' type='command' style='md:text-base text-sm' />
                                    )
                                }
                            </>
                        }
                    />
                </div>
            }
        />

    )
}
