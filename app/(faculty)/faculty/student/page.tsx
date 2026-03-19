import React from 'react';
import { prisma } from "@/lib/prisma";
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Prisma } from '@prisma/client';

// --- Icons (Matching Admin Design) ---
function IconSearch({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;
}

function IconFilter({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>;
}

function IconPlus({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14m-7-7v14" /></svg>;
}


export default async function FacultyStudent({
    searchParams
}: {
    searchParams: Promise<{ query?: string; filter?: string }>
}) {
    const params = await searchParams;
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const query = params.query || '';
    const filter = params.filter || '';

    const where: Prisma.StudentWhereInput = query ? {
        OR: [
            { StudentName: { contains: query, mode: 'insensitive' } },
            { Email: { contains: query, mode: 'insensitive' } },
            { Phone: { contains: query, mode: 'insensitive' } }
        ]
    } : {};

    let orderBy: any = [
        { isActive: "desc" },
        { CreatedAt: "desc" }
    ];

    if (filter === 'name') {
        orderBy = { StudentName: 'asc' };
    } else if (filter === 'recent') {
        orderBy = { CreatedAt: 'desc' };
    }

    const students = await prisma.student.findMany({
        where,
        select: {
            StudentId: true,
            StudentName: true,
            CreatedAt: true,
            isActive: true,
        },
        orderBy
    });

    return (
        <div className="min-h-full bg-transparent p-4 md:p-8 font-sans selection:bg-indigo-500/30">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* --- Header Section --- */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 animate-in fade-in slide-in-from-top-4 duration-700">
                    <div className="space-y-2 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-2">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-500 dark:text-indigo-400">Directory</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                            Student <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">Hub</span>
                        </h1>
                        <p className="text-gray-500 dark:text-neutral-400 text-lg max-w-xl font-light mx-auto lg:mx-0">
                            Explore and manage all students in the system.
                        </p>
                    </div>

                    <form action="" method="GET" className="flex flex-col sm:flex-row items-center gap-4">
                        {/* Search Input */}
                        <div className="relative group w-full sm:w-72">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <IconSearch className="text-gray-400 dark:text-neutral-500 group-focus-within:text-indigo-500 dark:group-focus-within:text-indigo-400 transition-colors" />
                            </div>
                            <input
                                type="text"
                                name="query"
                                defaultValue={query}
                                placeholder="Search students..."
                                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-neutral-900/40 backdrop-blur-md border border-gray-200 dark:border-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:focus:ring-indigo-500/50 transition-all shadow-sm dark:shadow-xl"
                            />
                        </div>

                        {/* Filter Dropdown */}
                        <div className="relative w-full sm:w-auto flex">
                            <select
                                name="filter"
                                defaultValue={filter}
                                className="w-full sm:w-44 pl-12 pr-10 py-3.5 rounded-2xl bg-white dark:bg-neutral-900/40 backdrop-blur-md border border-gray-200 dark:border-white/5 text-gray-700 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:focus:ring-indigo-500/50 appearance-none cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-neutral-800/60 shadow-sm dark:shadow-xl"
                            >
                                <option value="">All Students</option>
                                <option value="recent">Recently Joined</option>
                                <option value="name">Sort by Name</option>
                            </select>
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <IconFilter className="text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <div className="absolute inset-y-0 right-10 flex items-center pointer-events-none text-gray-400 dark:text-neutral-500">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                            </div>
                            <button type="submit" className="hidden">Search</button>
                        </div>
                    </form>
                </div>

                {/* --- Students Grid --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    {/* Add New Student Card */}
                    <Link
                        href="/faculty/student/insert"
                        className="group relative flex flex-col items-center justify-center min-h-[340px] rounded-[2rem] border-2 border-dashed border-gray-200 dark:border-white/10 p-8 transition-all duration-500 hover:border-indigo-500/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/[0.03] hover:shadow-xl dark:hover:shadow-indigo-500/10 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative w-20 h-20 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 flex items-center justify-center mb-6 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20">
                            <IconPlus className="text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors" />
                        </div>
                        <div className="text-center relative">
                            <span className="block text-xl font-bold text-gray-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">Add Student</span>
                            <span className="block text-sm text-gray-500 dark:text-neutral-500 mt-2 font-light">Bring a new learner onboard.</span>
                        </div>
                    </Link>
                    {students.map((student, index) => (
                        <Link
                            href={`/faculty/student/${student.StudentId}`}
                            key={student.StudentId}
                            className="group relative bg-white dark:bg-neutral-900/40 backdrop-blur-md border border-gray-200 dark:border-white/5 rounded-[2rem] p-8 transition-all duration-500 hover:-translate-y-3 shadow-md hover:shadow-2xl dark:hover:shadow-indigo-500/10 flex flex-col items-center overflow-hidden"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            {/* Card Background Glow */}
                            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-indigo-500/[0.05] dark:bg-indigo-500/10 rounded-full blur-[40px] group-hover:bg-indigo-500/15 dark:group-hover:bg-indigo-500/20 transition-all duration-700" />

                            {/* Avatar Section */}
                            <div className="relative w-32 h-32 mb-8 z-10">
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-500/20 dark:from-indigo-500/40 to-violet-500/20 dark:to-violet-500/40 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="relative w-full h-full rounded-2xl p-[3px] bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 overflow-hidden transition-all duration-500 group-hover:rotate-3 group-hover:scale-105 group-hover:border-indigo-500/20 dark:group-hover:border-indigo-500/30">
                                    <div className="w-full h-full rounded-[13px] bg-gray-50 dark:bg-neutral-950 overflow-hidden">
                                        <img
                                            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${student.StudentName}`}
                                            alt={student.StudentName}
                                            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${!student.isActive ? 'grayscale opacity-50' : ''}`}
                                        />
                                    </div>
                                </div>
                                {/* Status Badge */}
                                <div className={`absolute -top-1 -right-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border shadow-sm z-20 ${student.isActive
                                    ? 'bg-green-500/10 text-green-600 border-green-500/20'
                                    : 'bg-red-500/10 text-red-600 border-red-500/20'
                                    }`}>
                                    {student.isActive ? 'Active' : 'Inactive'}
                                </div>
                            </div>

                            {/* Info Section */}
                            <div className="text-center space-y-4 w-full relative z-10">
                                <div className="space-y-1">
                                    <h2 className="text-2xl font-extrabold text-gray-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors truncate px-2">
                                        {student.StudentName}
                                    </h2>
                                    <p className="text-gray-500 dark:text-neutral-500 text-sm font-medium transition-colors group-hover:text-gray-600 dark:group-hover:text-neutral-400">
                                        ID: #{student.StudentId}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-gray-100 dark:border-white/5">
                                    <div className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                                        <span className="text-sm font-bold uppercase tracking-widest text-[10px]">View Details</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* --- Empty State --- */}
                {students.length === 0 && (
                    <div className="bg-gray-50 dark:bg-neutral-900/20 rounded-3xl border border-dashed border-gray-200 dark:border-white/5 p-20 text-center animate-in zoom-in duration-700">
                        <div className="w-20 h-20 rounded-2xl bg-white dark:bg-white/5 shadow-sm dark:shadow-none flex items-center justify-center mx-auto mb-6">
                            <IconSearch className="w-10 h-10 text-gray-300 dark:text-neutral-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No students found</h3>
                        <p className="text-gray-500 dark:text-neutral-500">There are no students registered in the system yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}