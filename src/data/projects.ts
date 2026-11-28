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
        type: "Mobile",
        title: "SpendWise",
        slug: "spendwise",
        desc: "Aplikasi pencatat keuangan pribadi yang mengutamakan penggunaan offline untuk memantau pemasukan dan pengeluaran harian. Dirancang dengan fokus pada UI/UX yang nyaman, pengelompokan tanggal, filter kategori dinamis, dan pengelolaan data lokal menggunakan SQLite.",
        tech: ["Flutter", "Dart", "SQLite"],
        feature: [
            "Penyimpanan offline",
            "Pengelompokan Tanggal",
            "Filter Kategori",
        ],
        image: spendwiseImg,
        link: {
            demo: "",
            github: "https://github.com/Neptsss/SpendWise"
        }
    },
    {
        id: 2,
        type: "Mobile",
        title: "Booking Resto",
        slug: "booking-resto",
        desc: "Aplikasi pemesanan restoran yang memungkinkan pengguna menjelajahi restoran, melihat detail, dan membuat reservasi. Pengguna dapat mendaftar dan masuk melalui Firebase Authentication, sementara data pemesanan disimpan di Cloud Firestore.",
        tech: ["Flutter", "Dart", "Firebase"],
        feature: [
            "Autentikasi Pengguna",
            "Pencarian Restoran",
            "Filter Restoran",
            "Pengurutan Alfabetis",
            "Pemesanan Restoran",
        ],
        image: bookingRestoImg,
        link: {
            demo: "",
            github: "https://github.com/Neptsss/resturant_app"
        },
    },
    {
        id: 3,
        type: "Website",
        title: "Manajemen Arsip",
        slug: "archive_management",
        desc: "Sistem pengarsipan internal untuk menyederhanakan alur kerja penyimpanan dokumen. Platform ini mengelola arsip digital melalui operasi CRUD, pelacakan tenggat otomatis, serta ekspor Excel dinamis dengan filter tanggal dan kriteria dokumen.",
        tech: ["PHP", "JavaScript", "MySQL", "Laravel", "TailwindCSS"],
        feature: [
            "Pengelolaan Dokumen",
            "Operasi CRUD",
            "Pelacakan Tenggat",
            "Ekspor Excel",
            "Penyaringan Data"
        ],
        image: archiveImg,
        link: {
            demo: "",
            github: ""
        }
    },

    {
        id: 4,
        type: "Website",
        title: "Paradise Massage",
        slug: "paradise_massage",
        desc: "Aplikasi profil bisnis responsif untuk menyebarkan jangkauan layanan kebugaran lokal. Platform ini dioptimalkan agar mudah ditemukan melalui pencarian lokal (SEO) dan memiliki antarmuka intuitif untuk memudahkan pelanggan.",
        tech: ["JavaScript", "TailwindCSS", "React.js"],
        feature: [
            "Desain Responsif",
            "Optimasi SEO",
            "Integrasi Kontak",
        ],
        image: paradiseImg,
        link: {
            demo: "https://paradisemassage.biz.id",
            github: "https://github.com/Neptsss/paradise-massage"
        }
    },

    {
        id: 5,
        type: "Website",
        title: "Manajemen Karyawan",
        slug: "employee_management",
        desc: "Merancang skema basis data dan logika backend untuk pendaftaran karyawan, serta memastikan integrasi dengan frontend yang dikembangkan tim.",
        tech: ["PHP", "JavaScript", "MySQL", "CodeIgniter", "Bootstrap"],
        feature: [
            "Pengelolaan Karyawan",
            "Operasi CRUD",
            "Formulir Pendaftaran",
            "Pengembangan Backend"
        ],
        image: kepegawaianImg,
        link: {
            demo: "",
            github: ""
        }
    },

    {
        id: 6,
        type: "Website",
        title: "Manajemen Gudang",
        slug: "warehouse_management",
        desc: "Sistem inventaris sekolah yang digunakan untuk melacak penyimpanan barang dan anggaran yang digunakan dalam pembelian barang tersebut. Berfokus dalam membangun CRUD barang, database, QR code barang, dan hak akses pengguna pada sistem inventaris sekolah.",
        tech: ["PHP", "JavaScript", "Laravel", "Bootstrap"],
        feature: [
            "Pengelolaan Inventaris",
            "Pelacakan Anggaran",
            "Operasi CRUD",
            "Pengelolaan Hak Akses"
        ],
        image: gudangImg,
        link: {
            demo: "",
            github: "https://github.com/pengelolaan-gudang-smea/gudang-app"
        }
    },

    {
        id: 7,
        type: "Website",
        title: "Dasbor Mata Uang",
        slug: "currency_dashboard",
        desc: "Aplikasi untuk mencatat nota transaksi dan mengonversi nilai antar mata uang. Aplikasi ini membantu untuk mencatat transaksi serta menghitung hasil konversi berdasarkan kurs yang berlaku.",
        tech: ["PHP", "JavaScript", "MySQL", "Laravel", "TailwindCSS"],
        feature: [
            "Pencatatan Nota Transaksi",
            "Konversi Mata Uang",
            "Perhitungan Kurs",
        ],
        image: currencyImg,
        link: {
            demo: "",
            github: ""
        }
    },


];
