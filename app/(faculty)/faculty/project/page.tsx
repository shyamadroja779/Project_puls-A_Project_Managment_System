import React from 'react';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function FacultyProjectsPage() {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const staffId = user.id;

    const assignedProjects = await prisma.projectGroup.findMany({
        where: {
            OR: [
                { GuideStaffId: staffId },
                { ConvenerStaffId: staffId },
                { ExpertStaffId: staffId }
            ]
        },
        include: {
            ProjectType: true,
            Members: {
                include: {
                    Student: { select: { StudentName: true } }
                }
            },
            Meetings: {
                orderBy: { MeetingDateTime: 'desc' }
            }
        },
        orderBy: { Created: 'desc' }
    });

    const completedCount = assignedProjects.filter(p => p.Status === 'Completed').length;
    const inProgressCount = assignedProjects.filter(p => p.Status === 'In Progress').length;

    return (
        <div className="min-h-screen p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                            My Assigned <span className="text-indigo-600">Projects</span>
                        </h1>
                        <p className="text-gray-500 dark:text-neutral-400 mt-2">
                            Tracking and management for projects you are supervising or evaluating.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="px-6 py-3 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/10 rounded-2xl shadow-sm">
                            <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest leading-none mb-1">Total Assigned</p>
                            <p className="text-2xl font-black text-indigo-600">{assignedProjects.length}</p>
                        </div>
                        <div className="px-6 py-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-500/20">
                            <p className="text-[10px] uppercase font-black text-indigo-100 tracking-widest leading-none mb-1">Completed</p>
                            <p className="text-2xl font-black">{completedCount}</p>
                        </div>
                    </div>
                </div>

                {/* Progress Tracking Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {assignedProjects.length > 0 ? assignedProjects.map((project) => (
                        <div 
                            key={project.ProjectGroupId}
                            className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-6 hover:shadow-2xl transition-all group relative overflow-hidden"
                        >
                            <div className={`absolute top-0 right-0 px-4 py-1 rounded-bl-2xl text-[10px] font-black uppercase tracking-widest ${
                                project.Status === 'Completed' ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'
                            }`}>
                                {project.Status}
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                                <span className="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-tighter">
                                    {project.ProjectType.Name}
                                </span>
                            </div>

                            <h3 className="text-xl font-black text-gray-900 dark:text-white leading-tight mb-2 line-clamp-1">
                                {project.ProjectTitle}
                            </h3>
                            <p className="text-xs font-bold text-indigo-500 mb-4">
                                {project.ProjectGroupName}
                            </p>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-gray-400 font-bold uppercase tracking-widest">Team Size</span>
                                    <span className="text-gray-900 dark:text-white font-black">{project.Members.length} Students</span>
                                </div>
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-gray-400 font-bold uppercase tracking-widest">Meetings Held</span>
                                    <span className="text-gray-900 dark:text-white font-black">{project.Meetings.length}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mt-6">
                                <Link 
                                    href={`/faculty/project-group/${project.ProjectGroupId}`}
                                    className="px-4 py-2.5 bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-black uppercase tracking-widest text-center hover:bg-gray-100 dark:hover:bg-white/10 transition-all border border-gray-200 dark:border-white/5"
                                >
                                    Dashboard
                                </Link>
                                <Link 
                                    href={`/faculty/project-group/${project.ProjectGroupId}#resources`}
                                    className="px-4 py-2.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl text-xs font-black uppercase tracking-widest text-center hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-all border border-indigo-100 dark:border-indigo-500/20"
                                >
                                    Resources
                                </Link>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-full py-24 text-center bg-gray-50 dark:bg-neutral-950/20 rounded-[3rem] border-2 border-dashed border-gray-200 dark:border-white/5">
                            <h2 className="text-xl font-bold text-gray-400 italic">No assigned projects found.</h2>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
