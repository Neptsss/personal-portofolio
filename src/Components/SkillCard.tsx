import useTypeWriter from "../hooks/useTypewriter";
import TerminalCard from "./TerminalCard";
import TerminalText from "./TerminalText";

interface SkillTerminalProps {
    type: string;
    skills: string[];
    enabled: boolean;
    delay: number;
    speed :number;
}
export default function SkillCard({ type, skills, enabled, delay, speed }: SkillTerminalProps) {
    const { displayText, isTyping, isDone } = useTypeWriter({
        text: `cd ${type}`,
        speed: speed,
        delay: delay,
        enabled: enabled,
    })
    return (
        <TerminalCard pathTitle="skills" children={
            <>
                <TerminalText command={displayText} path="skills" type="command" style="md:text-base text-sm" isTyping={isTyping} />

                {isDone && (
                    <>
                        <TerminalText command="ls" path={`skills/${type}`} type="command" style="md:text-base text-sm" />
                        <div className="text-white">
                            {skills.map((skill, index) => (
                                <p key={index}>
                                    {skill}
                                </p>
                            ))}
                        </div>
                        <TerminalText command="" path={`skills/${type}`} type="command" />
                    </>
                )}
            </>
        } />
    )
}