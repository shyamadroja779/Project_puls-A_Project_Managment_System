import React from 'react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

// Simple Icons
function IconPlus({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14m-7-7v14" /></svg>;
}

function IconUsers({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
}

export default async function ProjectGroupsPage() {
    const projectGroups = await prisma.projectGroup.findMany({
        include: {
            ProjectType: true,
            Members: {
                include: {
                    Student: {
                        select: { StudentName: true }
                    }
                }
            }
        },
        orderBy: { Created: 'desc' }
    });

    return (
        <div className="min-h-screen bg-transparent p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
                            Project <span className="text-indigo-600">Groups</span>
                        </h1>
                        <p className="text-gray-500 dark:text-neutral-400 mt-2">
                            Manage student groups, assigned project types, and project progress.
                        </p>
                    </div>

                    <Link
                        href="/faculty/project-group/create"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                        <IconPlus />
                        New Group
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projectGroups.map((group) => (
                        <div
                            key={group.ProjectGroupId}
                            className="bg-white dark:bg-neutral-900/40 backdrop-blur-md border border-gray-200 dark:border-white/5 rounded-3xl p-6 hover:shadow-2xl transition-all group flex flex-col"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider border border-indigo-100 dark:border-indigo-500/20">
                                    {group.ProjectType.Name}
                                </span>
                                <span className="text-gray-400 dark:text-neutral-500 text-xs">
                                    ID: #{group.ProjectGroupId}
                                </span>
                            </div>

                            <Link href={`/faculty/project-group/${group.ProjectGroupId}`} className="block group/title">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 group-hover/title:text-indigo-600 transition-colors">
                                    {group.ProjectGroupName}
                                </h3>
                                <p className="text-gray-500 dark:text-neutral-400 text-sm line-clamp-2 mb-4">
                                    {group.ProjectTitle}
                                </p>
                            </Link>

                            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-gray-500 dark:text-neutral-500">
                                        <IconUsers />
                                        <span className="text-sm font-medium">{group.Members.length} Members</span>
                                    </div>
                                    <Link
                                        href={`/faculty/project-group/${group.ProjectGroupId}`}
                                        className="text-indigo-600 dark:text-indigo-400 text-sm font-bold hover:underline"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {projectGroups.length === 0 && (
                        <div className="col-span-full py-20 bg-gray-50 dark:bg-neutral-950/20 rounded-3xl border border-dashed border-gray-200 dark:border-white/10 text-center">
                            <p className="text-gray-500 dark:text-neutral-400 font-medium">No project groups created yet.</p>
                            <Link href="/faculty/project-group/create" className="text-indigo-600 font-bold mt-2 block hover:underline">
                                Start by creating your first group
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
