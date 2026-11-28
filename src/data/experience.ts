import type { Experience } from "../types/Experience";

export const experiences: Experience[] = [
    {
        role: 'Asisten Praktikum Struktur Data (Java)',
        slug: 'asisten-praktikum',
        organization: 'Universitas Teknologi Digital Indonesia',
        period: 'Maret 2026 - Juli 2026',
        details: [
            'Menyiapkan sesi praktikum pemrograman bersama dosen.',
            'Membantu mahasiswa mengerjakan tugas praktikum dan menyelesaikan masalah pemrograman.',
            'Menyusun standar penilaian dan menyiapkan laporan praktikum mahasiswa.',
        ],
    },
    {
        role: 'Website Developer (Freelance)',
        slug: 'freelance',
        organization: 'SMK Negeri 1 Bantul',
        period: 'Oktober 2023 - Juli 2024',
        details: [
            'Membangun sistem inventaris sekolah dengan pengelolaan barang, basis data, dan kode QR.',
            'Menerapkan akses berbasis peran untuk berbagai jenis pengguna.',
        ],
    },
    {
        role: 'Website Developer (PKL)',
        slug: 'pkl',
        organization: 'CV. Mitra Sejahtera',
        period: 'Maret 2023 - April 2024',
        details: [
            'Membangun sistem pengarsipan perusahaan responsif menggunakan Laravel dan MySQL.',
            'Membuat form pencatatan pegawai yang terhubung ke MySQL dan memperbaiki error laporan kehadiran.',
            'Men-deploy aplikasi ke cPanel dan mengonfigurasi basis datanya',
        ],
    },
]