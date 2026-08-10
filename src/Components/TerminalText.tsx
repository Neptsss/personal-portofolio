
interface typeTerminalText {
    command?: string,
    path?: string,
    type: string,
    style?: string,
    isTyping?:boolean
}

export default function TerminalText({ command = '', path = '', type, style, isTyping = false }: typeTerminalText) {
    return (
        <>
            <p className={`text-white md:break-normal break-all ${style} ${(type === 'title' ? '' : 'my-5')}`}>
                <span className="text-green-600">noval@portfolio</span>:<span className={`${(type === 'title') ? '' : 'text-blue-600'}`}>~{path ? `/${path}` : ''}</span>{(type === 'title' ? '' : '$')} {command}{(isTyping || command.length <= 0 && type !== 'title') ? <span className="ml-1 animate-pulse ">_</span> : ''}
            </p>
        </>
    )
}