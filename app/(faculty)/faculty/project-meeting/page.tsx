import React from 'react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

// Simple Icons
function IconPlus({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14m-7-7v14" /></svg>;
}

function IconCalendar({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>;
}

export default async function ProjectMeetingsPage() {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const projectMeetings = await prisma.projectMeeting.findMany({
        where: {
            ProjectGroup: {
                OR: [
                    { GuideStaffId: user.id },
                    { ConvenerStaffId: user.id },
                    { ExpertStaffId: user.id }
                ]
            }
        },
        include: {
            ProjectGroup: {
                select: { ProjectGroupName: true, ProjectTitle: true }
            },
            GuideStaff: {
                select: { StaffName: true }
            }
        },
        orderBy: { MeetingDateTime: 'desc' }
    });

    return (
        <div className="min-h-screen bg-transparent p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
                            Project <span className="text-indigo-600">Meetings</span>
                        </h1>
                        <p className="text-gray-500 dark:text-neutral-400 mt-2">
                            Manage meetings, discussions, and progress between students and their guides.
                        </p>
                    </div>

                    <Link
                        href="/faculty/project-meeting/create"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                        <IconPlus />
                        New Meeting
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projectMeetings.map((meeting) => (
                        <div
                            key={meeting.ProjectMeetingId}
                            className="bg-white dark:bg-neutral-900/40 backdrop-blur-md border border-gray-200 dark:border-white/5 rounded-3xl p-6 hover:shadow-2xl transition-all group flex flex-col"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider border border-indigo-100 dark:border-indigo-500/20">
                                    {meeting.MeetingStatus}
                                </span>
                                <span className="text-gray-400 dark:text-neutral-500 text-xs">
                                    ID: #{meeting.ProjectMeetingId}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">
                                {meeting.ProjectGroup.ProjectGroupName}
                            </h3>
                            <p className="text-gray-500 dark:text-neutral-400 text-sm line-clamp-2 mb-4 font-medium">
                                Guide: {meeting.GuideStaff.StaffName}
                            </p>
                            <p className="text-gray-500 dark:text-neutral-400 text-sm line-clamp-2 mb-4 italic">
                                "{meeting.MeetingPurpose}"
                            </p>

                            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-gray-500 dark:text-neutral-500">
                                        <IconCalendar />
                                        <span className="text-sm font-medium">
                                            {new Date(meeting.MeetingDateTime).toLocaleDateString()} {new Date(meeting.MeetingDateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                        </span>
                                    </div>
                                    <Link
                                        href={`/faculty/project-meeting/${meeting.ProjectMeetingId}`}
                                        className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 text-sm font-black hover:gap-2 transition-all uppercase tracking-tighter"
                                    >
                                        View Details
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {projectMeetings.length === 0 && (
                        <div className="col-span-full py-20 bg-gray-50 dark:bg-neutral-950/20 rounded-3xl border border-dashed border-gray-200 dark:border-white/10 text-center">
                            <p className="text-gray-500 dark:text-neutral-400 font-medium">No meetings scheduled yet.</p>
                            <Link href="/faculty/project-meeting/create" className="text-indigo-600 font-bold mt-2 block hover:underline">
                                Start by scheduling your first meeting
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
