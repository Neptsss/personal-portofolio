import { useEffect, useState } from "react";

export default function useSection() {
    const [activeSection, setActiveSection] = useState('');
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection((current)=>current === entry.target.id ? current : entry.target.id)
                }
            })
        }, {
            rootMargin: "-50% 0px -50% 0px"
        });
        const sections = ['about', 'skills', 'experience', 'certificates', 'projects', 'contact'];

        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element)
        })

        return () => {
            observer.disconnect();
        }
    }, [])

    return {activeSection}
}
