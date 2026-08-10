import { useEffect, useState } from "react";

type writer = {
    text: string
    speed: number,
    delay?: number,
    enabled: boolean,
}
export default function useTypeWriter({ text, speed = 50, delay = 1000, enabled = true }: writer) {
    const [displayText, setDisplayText] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const [hasPlayed, setHasPlayed] = useState(false);

    useEffect(() => {
        if (!enabled || !text || hasPlayed) {
            return;
        }
        let i = 0;
        let delayTimer: ReturnType<typeof setTimeout>;
        setDisplayText('')
        setIsTyping(true)
        const typingInterval = setInterval(() => {
            if (i < text.length) {
                const char = text.charAt(i);
                setDisplayText((prevText) => prevText + char);
                i++
            } else {
                clearInterval(typingInterval)
                setIsTyping(false)

                delayTimer = setTimeout(() => {
                    setHasPlayed(true)
                }, delay)
            }
        }, speed)

        return () => {
            clearInterval(typingInterval);
            clearTimeout(delayTimer)
        }
    }, [text, speed, enabled, delay,hasPlayed])

    return { displayText, isTyping,isDone:hasPlayed };
}