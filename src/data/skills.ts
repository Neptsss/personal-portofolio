import type { Skill } from "../types/skills";

export const skillList: Skill[] = [
    {
        type: 'frontend',
        speed: 150,
        delay: 400,
        skills: [
            "React.js", "JavaScript", "TailwindCSS", "HTML", "CSS"
        ]
    },
    {
        type: 'backend',
        speed: 180,
        delay: 470,
        skills: [
            "Laravel", "CodeIgniter", "PHP",]
    },
    {
        type: 'database',
        speed: 200,
        delay: 570,
        skills: ["MySQL", "SQLite"]
    },
    {
        type: 'mobile',
        speed: 210,
        delay: 600,
        skills: ["Flutter", "Dart"]
    },
]