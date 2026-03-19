import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

// --- Icons ---
function IconSearch({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;
}

function IconFilter({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>;
}

function IconPlus({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14m-7-7v14" /></svg>;
}

export default async function AdminFaculty() {
    const facultyList = await prisma.staff.findMany({
        where: {},
        select: {
            StaffId: true,
            StaffName: true,
            isActive: true,
        },
        orderBy: [
            { isActive: "desc" },
            { StaffId: "asc" }
        ],
    });

    return (
        <div className="min-h-full bg-transparent p-6 md:p-10 font-sans selection:bg-indigo-500/30">
            <div className="max-w-7xl mx-auto space-y-16">
                {/* --- Header Section --- */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 animate-in fade-in slide-in-from-top-6 duration-1000">
                    <div className="space-y-4 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mx-auto md:mx-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-indigo-500 dark:text-indigo-400">Institutional Faculty</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-gray-900 dark:text-white leading-none">
                            Academic <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-400 dark:to-fuchsia-400">Registry</span>
                        </h1>
                        <p className="text-gray-500 dark:text-neutral-400 text-xl max-w-2xl font-medium leading-relaxed mx-auto md:mx-0">
                            A streamlined directory of our distinguished educators and researchers.
                        </p>
                    </div>

                    <Link
                        href="/admin/faculty/insert"
                        className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold hover:scale-105 transition-all active:scale-95 shadow-2xl shadow-gray-900/20 dark:shadow-white/10 w-full md:w-auto justify-center"
                    >
                        <IconPlus className="w-5 h-5" />
                        <span>Onboard Faculty</span>
                    </Link>
                </div>

                {/* --- Faculty Grid --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {/* Add New Faculty Card */}
                    <Link
                        href="/admin/faculty/insert"
                        className="group relative flex flex-col items-center justify-center min-h-[340px] rounded-[2.5rem] border-2 border-dashed border-gray-200 dark:border-white/10 p-8 transition-all duration-500 hover:border-indigo-500/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/[0.03] hover:shadow-xl dark:hover:shadow-indigo-500/10 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative w-20 h-20 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 flex items-center justify-center mb-6 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20">
                            <IconPlus className="text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors" />
                        </div>
                        <div className="text-center relative">
                            <span className="block text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Onboard Faculty</span>
                            <span className="block text-sm text-gray-500 dark:text-neutral-500 mt-2 font-medium">Add a new expert profile.</span>
                        </div>
                    </Link>

                    {facultyList.map((faculty, index) => (
                        <div
                            key={faculty.StaffId}
                            className="group relative animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
                            style={{ animationDelay: `${(index + 1) * 50}ms` }}
                        >
                            <Link
                                href={`/admin/faculty/${faculty.StaffId}`}
                                className="flex flex-col items-center justify-center relative z-10 bg-white dark:bg-neutral-900/40 backdrop-blur-2xl border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 min-h-[340px] transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] group-hover:border-indigo-500/20"
                            >
                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Avatar Replacement (Micah Style) */}
                                <div className="relative w-24 h-24 mb-10 mx-auto">
                                    <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                    <div className="relative w-full h-full rounded-[2rem] bg-gray-50 dark:bg-neutral-950 border border-gray-100 dark:border-white/10 overflow-hidden flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:border-indigo-500/30">
                                        <img
                                            src={`https://api.dicebear.com/9.x/micah/svg?seed=${faculty.StaffName}`}
                                            alt={faculty.StaffName}
                                            className={`w-20 h-20 object-contain pt-2 ${!faculty.isActive ? 'grayscale opacity-50' : ''}`}
                                        />
                                    </div>
                                    {/* Status Badge */}
                                    <div className={`absolute -top-1 -right-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border shadow-sm z-20 ${faculty.isActive
                                        ? 'bg-green-500/10 text-green-600 border-green-500/20'
                                        : 'bg-red-500/10 text-red-600 border-red-500/20'
                                        }`}>
                                        {faculty.isActive ? 'Active' : 'Inactive'}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="text-center space-y-2">
                                    <div className="inline-block px-3 py-1 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 mb-2">
                                        <span className="text-[10px] font-black tracking-[0.2em] text-gray-400 dark:text-neutral-500 uppercase">
                                            ID: #{faculty.StaffId}
                                        </span>
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                                        {faculty.StaffName}
                                    </h2>
                                </div>
                            </Link>

                            {/* Card Shadow/Glow Background */}
                            < div className="absolute inset-x-8 bottom-0 h-16 bg-gradient-to-t from-indigo-500/10 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
                        </div>
                    ))}

                    {/* Empty State */}
                    {facultyList.length === 0 && (
                        <div className="col-span-full py-20 text-center space-y-4">
                            <div className="w-20 h-20 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                                <IconSearch className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">No faculty members found</h3>
                            <p className="text-gray-500 dark:text-neutral-500">Get started by adding your first faculty member to the system.</p>
                        </div>
                    )}
                </div>
            </div>
        </div >
    );
}