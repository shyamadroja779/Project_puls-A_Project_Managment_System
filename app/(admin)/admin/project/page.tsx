import React from 'react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function AdminProjectsPage() {
    const allProjects = await prisma.projectGroup.findMany({
        include: {
            ProjectType: true,
            GuideStaff: { select: { StaffName: true } },
            Members: { select: { StudentId: true } },
            Meetings: { select: { ProjectMeetingId: true } }
        },
        orderBy: { Created: 'desc' }
    });

    const completedCount = allProjects.filter(p => p.Status === 'Completed').length;
    const inProgressCount = allProjects.filter(p => p.Status === 'In Progress').length;
    const totalStudents = allProjects.reduce((acc, p) => acc + p.Members.length, 0);

    return (
        <div className="min-h-screen p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                            Global Project <span className="text-indigo-600">Inventory</span>
                        </h1>
                        <p className="text-gray-500 dark:text-neutral-400 mt-2">
                            Overview of all student research projects and coordination activities.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                         <div className="px-6 py-3 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/10 rounded-2xl shadow-sm">
                            <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest leading-none mb-1">Total</p>
                            <p className="text-2xl font-black text-indigo-600">{allProjects.length}</p>
                        </div>
                        <div className="px-6 py-3 bg-green-500 text-white rounded-2xl shadow-lg shadow-green-500/20">
                            <p className="text-[10px] uppercase font-black text-green-100 tracking-widest leading-none mb-1">Completed</p>
                            <p className="text-2xl font-black">{completedCount}</p>
                        </div>
                         <div className="px-6 py-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-500/20 text-center">
                            <p className="text-[10px] uppercase font-black text-indigo-100 tracking-widest leading-none mb-1 text-center">Students</p>
                            <p className="text-2xl font-black">{totalStudents}</p>
                        </div>
                    </div>
                </div>

                {/* Tracking Table or Grid */}
                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 dark:bg-white/5 border-b border-gray-100 dark:border-white/5">
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Project Group</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Type</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Guide</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                                {allProjects.map((project) => (
                                    <tr key={project.ProjectGroupId} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                                        <td className="px-8 py-6">
                                            <p className="font-black text-gray-900 dark:text-white">{project.ProjectGroupName}</p>
                                            <p className="text-xs text-indigo-500 font-bold mt-1 line-clamp-1">{project.ProjectTitle}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-500/20">
                                                {project.ProjectType.Name}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                                {project.GuideStaff?.StaffName || "Unassigned"}
                                            </p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${project.Status === 'Completed' ? 'bg-green-500' : 'bg-amber-500'}`} />
                                                <span className={`text-xs font-black uppercase tracking-widest ${project.Status === 'Completed' ? 'text-green-600' : 'text-amber-600'}`}>
                                                    {project.Status}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <Link 
                                                href={`/admin/projectgroup/${project.ProjectGroupId}`}
                                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md shadow-indigo-500/20"
                                            >
                                                Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
