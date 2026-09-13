export interface Project {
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
