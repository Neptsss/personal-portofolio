import type { ReactNode } from "react";
import TerminalText from "./TerminalText";

interface TerminalCard  {
    children: ReactNode,
    pathTitle?: string
}

export default function TerminalCard({ children, pathTitle = '' }: TerminalCard) {
    return (
        <div className=" bg-slate-800/75 rounded-2xl flex flex-col justify-start shadow-sm shadow-teal-400/20 font-jetbrains" data-aos="fade-up">
            <div className=' bg-[#070D1B] p-4 rounded-t-2xl grid md:grid-cols-3 grid-cols-1 items-center'>
                <div className='md:flex items-center space-x-2 hidden'>
                    <div className='h-3 w-3 bg-red-500 rounded-full' />
                    <div className='h-3 w-3 bg-yellow-500 rounded-full' />
                    <div className='h-3 w-3 bg-green-500 rounded-full' />
                </div>
                <div>
                    <TerminalText type='title' path={`${pathTitle}`} style='md:justify-self-center md:text-sm text-xs ' />
                </div>
            </div>
            <div className='p-3 md:p-4'>
                {children}
            </div>
        </div>
    )
}