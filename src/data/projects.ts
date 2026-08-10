import type { Project } from "../types/projects";

import archiveImg from "../assets/image/project/archive.webp";
import paradiseImg from "../assets/image/project/paradise.webp";
import kepegawaianImg from "../assets/image/project/kepegawaian.webp";
import gudangImg from "../assets/image/project/gudang.webp";
import currencyImg from "../assets/image/project/currency.webp";

export const projects: Project[] = [
    {
        id: 1,
        type: "Website",
        title: "Archive Management",
        slug: "archive_management",
        desc: "A secure internal archiving system designed to manage client documents and digital records. Due to the sensitive nature of the data, the source code is kept confidential. The system addresses document management needs through CRUD operations, document tagging, automated deadline tracking, and dynamic Excel exports with filtering by date, year, and other criteria.",
        tech: ["PHP", "JavaScript", "MySQL", "Laravel", "TailwindCSS"],
        feature: [
            "Document Management",
            "CRUD Operations",
            "Deadline Tracking",
            "Excel Export",
            "Data Filtering"
        ],
        image: archiveImg,
        link: {
            demo: "",
            github: ""
        }
    },

    {
        id: 2,
        type: "Website",
        title: "Paradise Massage",
        slug: "paradise_massage",
        desc: "A responsive business website developed for a traditional massage service in Yogyakarta. The platform was designed to establish the business's online presence, showcase its services, improve local search visibility, and make it easier for potential customers to get in touch.",
        tech: ["JavaScript", "TailwindCSS", "React.js"],
        feature: [
            "Responsive Design",
            "SEO Optimization",
            "Contact Integration",
        ],
        image: paradiseImg,
        link: {
            demo: "https://paradisemassage.biz.id",
            github: "https://github.com/Neptsss/paradise-massage"
        }
    },

    {
        id: 3,
        type: "Website",
        title: "Employee Management",
        slug: "employee_management",
        desc: "A private internal employee management system developed collaboratively to manage employee personal data and operational roles. Due to the sensitive nature of the information, the source code is kept confidential. My responsibilities focused on designing the database schema and developing the back-end logic for employee registration and data processing, which was then integrated into the main system interface developed by my teammates.",
        tech: ["PHP", "JavaScript", "MySQL", "CodeIgniter", "Bootstrap"],
        feature: [
            "Employee Management",
            "CRUD Operations",
            "Registration Forms",
            "Backend Development"
        ],
        image: kepegawaianImg,
        link: {
            demo: "",
            github: ""
        }
    },

    {
        id: 4,
        type: "Website",
        title: "Warehouse Management",
        slug: "warehouse_management",
        desc: "A collaborative warehouse management system developed for a school to manage inventory and operational budgets. My role focused on refining the existing system and implementing missing functionalities based on user requirements to create a more complete and seamless workflow.",
        tech: ["PHP", "JavaScript", "Laravel", "Bootstrap"],
        feature: [
            "Inventory Management",
            "Budget Tracking",
            "CRUD Operations",
            "System Refinement"
        ],
        image: gudangImg,
        link: {
            demo: "",
            github: "https://github.com/pengelolaan-gudang-smea/gudang-app"
        }
    },

    {
        id: 5,
        type: "Website",
        title: "Currency Dashboard",
        slug: "currency_dashboard",
        desc: "A private internal financial application developed collaboratively to manage currency exchange operations. Due to the sensitive nature of the financial data and user identities, the source code is kept confidential. My primary responsibility was developing the back-end architecture, including the core currency conversion logic and dynamic exchange rate calculations, which were integrated with the interface developed and debugged by my teammate.",
        tech: ["PHP", "JavaScript", "MySQL", "Laravel", "TailwindCSS"],
        feature: [
            "Currency Conversion",
            "Exchange Rate Calculation",
            "Backend Development",
        ],
        image: currencyImg,
        link: {
            demo: "",
            github: ""
        }
    }
];