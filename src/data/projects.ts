import type { Project } from "../types/projects";

import archiveImg from "../assets/image/project/archive.webp";
import paradiseImg from "../assets/image/project/paradise.webp";
import kepegawaianImg from "../assets/image/project/kepegawaian.webp";
import gudangImg from "../assets/image/project/gudang.webp";
import currencyImg from "../assets/image/project/currency.webp";
import spendwiseImg from "../assets/image/project/spendWise.webp";
import bookingRestoImg from "../assets/image/project/booking_resto.webp";

export const projects: Project[] = [
    {
        id: 1,
        type: "Website",
        title: "Archive Management",
        slug: "archive_management",
        desc: "An internal archiving system designed to streamline document workflows. The platform manages digital records through CRUD operations, automated deadline tracking, and dynamic Excel exports with date and criteria-based filtering.",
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
        desc: "A responsive business profile web application developed to establish a strong online presence for a local wellness service. The platform is optimized for local search visibility (SEO) and designed with an intuitive interface to streamline customer inquiries.",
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
        desc: "A collaborative internal HR system for managing personnel workflows and operational roles. I architected the database schema and engineered the backend logic for employee registration, ensuring seamless integration with the frontend client developed by the team.",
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
        desc: "An inventory and resource tracking system developed for an educational institution. My role focused on optimizing the existing architecture and implementing missing backend functionality to deliver a seamless end-to-end workflow.",
        tech: ["PHP", "JavaScript", "Laravel", "Bootstrap"],
        feature: [
            "Inventory Management",
            "Budget Tracking",
            "CRUD Operations",
            "System Optimization"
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
        desc: "A specialized financial tool designed to streamline currency exchange operations. I engineered the backend architecture, focusing on currency conversion logic and dynamic exchange rate calculations for consistent transaction processing.",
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
    },

    {
        id: 6,
        type: "Mobile",
        title: "SpendWise",
        slug: "spendwise",
        desc: "A clean, offline-first personal finance tracker built to monitor daily income and expenses. Developed with a strong focus on seamless UI/UX, featuring smart date grouping, dynamic category filtering, and local data management using SQLite.",
        tech: ["Flutter", "Dart", "SQLite"],
        feature: [
            "Offline-first Storage",
            "Date Grouping",
            "Category Filtering",
        ],
        image: spendwiseImg,
        link: {
            demo: "",
            github: "https://github.com/Neptsss/SpendWise"
        }
    },
    {
        id: 7,
        type: "Mobile",
        title: "Booking Resto",
        slug: "booking-resto",
        desc: "A restaurant booking mobile application that allows users to browse restaurants, view restaurant details, and make reservations. Users can register and log in using Firebase Authentication, while booking data is stored in Cloud Firestore.",
        tech: ["Flutter", "Dart", "Firebase"],
        feature: [
            "User Authentication",
            "Restaurant Data Search",
            "Restaurant Data Filtering",
            "Alphabetical Sorting",
            "Restaurant Booking",
        ],
        image: bookingRestoImg,
        link: {
            demo: "",
            github: "https://github.com/Neptsss/resturant_app"
        }
    }
];