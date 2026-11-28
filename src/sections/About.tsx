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
            title='Tentang'
            children={
                <div className="md:max-w-5xl md:mx-auto">
                    <TerminalCard
                        children={
                            <>
                                <TerminalText command={displayText} type='command' style='md:text-base text-sm' isTyping={isTyping} />
                                <div className={`grid transition-all duration-300 ease-in-out ${isDone ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                                    <div className='overflow-hidden'>
                                        <p className='text-white text-left leading-relaxed text-sm md:text-base '>
                                            Mahasiswa S1 Informatika yang berfokus pada pengembangan aplikasi mobile. Berangkat dari pengalaman sebagai website developer, memahami cara sebuah sistem bekerja dari sisi data hingga tampilan, dan kini mengembangkannya ke dunia mobile.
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
