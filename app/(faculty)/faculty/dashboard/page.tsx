import React from 'react';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

// --- Icons ---
function IconUsers({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
}

function IconBriefcase({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>;
}

function IconActivity({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>;
}

function IconClock({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>;
}

function IconTrendingUp({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>;
}

function IconShieldCheck({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>;
}

export default async function FacultyDashboard() {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const projectGroups = await prisma.projectGroup.findMany({
        where: {
            OR: [
                { GuideStaffId: user.id },
                { ConvenerStaffId: user.id },
                { ExpertStaffId: user.id }
            ]
        },
        include: {
            Members: true,
            Meetings: {
                orderBy: { Created: 'desc' },
                take: 5
            },
            Suggestions: {
                orderBy: { CreatedAt: 'desc' },
                take: 5
            }
        }
    });

    const activeProjectsCount = projectGroups.filter(g => g.Status === 'In Progress').length;
    const completedProjectsCount = projectGroups.filter(g => g.Status === 'Completed').length;

    let totalStudents = 0;
    projectGroups.forEach(g => totalStudents += g.Members.length);

    // Get all meetings for assigned groups
    const meetings = await prisma.projectMeeting.findMany({
        where: {
            ProjectGroupId: { in: projectGroups.map(g => g.ProjectGroupId) }
        },
        orderBy: { MeetingDateTime: 'desc' },
        take: 5,
        include: { ProjectGroup: true }
    });

    return (
        <div className="min-h-full space-y-10 animate-in fade-in duration-700">
            {/* --- Welcome Header --- */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
                        Faculty <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">Nexus</span>
                    </h1>
                    <p className="text-neutral-400 text-lg font-medium">Greetings, {user.name}. Here is your research and supervision overview.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                        <span className="text-sm font-bold text-neutral-300">
                            {new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                        </span>
                    </div>
                    <Link href="/faculty/project-group/create" className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-xl shadow-indigo-600/20 transition-all active:scale-95">
                        New Project
                    </Link>
                </div>
            </div>

            {/* --- Stats Grid --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { label: "Supervising", value: totalStudents.toString(), icon: IconUsers, color: "indigo" },
                    { label: "Active Projects", value: activeProjectsCount.toString(), icon: IconBriefcase, color: "emerald" },
                    { label: "Completed", value: completedProjectsCount.toString(), icon: IconShieldCheck, color: "violet" },
                ].map((stat, i) => (
                    <div
                        key={i}
                        className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-8 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10"
                    >
                        <div className={`absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-${stat.color}-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity`} />
                        <div className="flex items-start justify-between mb-6">
                            <div className={`p-4 rounded-2xl bg-${stat.color}-500/10 text-${stat.color}-400`}>
                                <stat.icon />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-neutral-500">{stat.label}</h4>
                            <p className="text-4xl font-black text-white leading-none">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- Main Dashboard Content --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* --- Research Velocity Hub --- */}
                <div className="lg:col-span-2 rounded-[2.5rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-10 pointer-events-none opacity-20">
                        <div className="w-64 h-64 bg-violet-500 rounded-full blur-[100px] animate-pulse" />
                    </div>

                    <div className="flex items-center justify-between mb-12 relative z-10">
                        <div className="space-y-1">
                            <h3 className="text-2xl font-black text-white flex items-center gap-3">
                                <span className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-violet-600 rounded-full" />
                                Research Analytics
                            </h3>
                            <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest">Global Supervision Efficiency</p>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20">
                            <div className="w-2 h-2 rounded-full bg-violet-500 animate-ping" />
                            <span className="text-[10px] font-black text-violet-400 uppercase tracking-widest">Active Analysis</span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                        {/* Orbital Visualization */}
                        <div className="relative w-64 h-64 flex items-center justify-center shrink-0">
                            <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-indigo-600 to-violet-700 shadow-[0_0_50px_rgba(139,92,246,0.4)] animate-pulse flex items-center justify-center border border-white/20">
                                <div className="text-center">
                                    <span className="block text-2xl font-black text-white">
                                        {projectGroups.length > 0 ? Math.round((completedProjectsCount / projectGroups.length) * 100) : 0}%
                                    </span>
                                    <span className="block text-[8px] font-bold uppercase text-violet-200 tracking-tighter">Completion</span>
                                </div>
                            </div>
                            <div className="absolute w-48 h-48 rounded-full border border-white/5 animate-[spin_12s_linear_infinite]" />
                            <div className="absolute w-64 h-64 rounded-full border border-white/5 animate-[spin_18s_linear_infinite_reverse]" />
                        </div>

                        {/* Metrics */}
                        <div className="flex-1 w-full space-y-6">
                            {[
                                { label: "Project Milestone Completion", value: projectGroups.length > 0 ? Math.round((completedProjectsCount / projectGroups.length) * 100) : 0, color: "indigo" },
                                { label: "Active Supervision", value: projectGroups.length > 0 ? 100 : 0, color: "emerald" },
                                { label: "Success Quotient", value: projectGroups.length > 0 ? 85 : 0, color: "violet" },
                            ].map((focus, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="flex justify-between items-center px-1">
                                        <span className="text-sm font-bold text-white">{focus.label}</span>
                                        <span className="text-sm font-black text-neutral-400">{focus.value}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full bg-gradient-to-r from-${focus.color}-600 to-${focus.color}-400 transition-all duration-1000 delay-300`}
                                            style={{ width: `${focus.value}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- Recent Activity --- */}
                <div className="lg:col-span-1 rounded-[2.5rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10 flex flex-col h-full">
                    <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-3">
                        <span className="w-2 h-8 bg-indigo-500 rounded-full" />
                        Live Feed
                    </h3>

                    <div className="space-y-8 flex-1">
                        {meetings.length > 0 ? meetings.map((meeting, i) => (
                            <div key={i} className="flex items-center gap-4 group">
                                <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-neutral-800 border border-white/5 shrink-0 flex items-center justify-center">
                                    <IconClock className="w-6 h-6 text-indigo-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-white font-bold truncate">
                                        {meeting.ProjectGroup.ProjectGroupName} <span className="font-medium text-neutral-500">Meeting</span>
                                    </p>
                                    <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest mt-1">
                                        {new Date(meeting.MeetingDateTime).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-neutral-500 text-sm">No recent activity.</p>
                        )}
                    </div>
                    <Link href="/faculty/project-meeting" className="w-full mt-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] text-center font-black uppercase tracking-widest text-neutral-500 hover:bg-white/10 transition-all">
                        View All Activity
                    </Link>
                </div>
            </div>

            {/* --- Second Row: Projects & Quick Actions --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Active Projects Grid */}
                <div className="lg:col-span-2 rounded-[2.5rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-black text-white flex items-center gap-3">
                            <span className="w-2 h-8 bg-emerald-500 rounded-full" />
                            My Project Groups
                        </h3>
                        <Link href="/faculty/project-group" className="text-xs font-black text-indigo-400 uppercase tracking-widest hover:underline">See All</Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {projectGroups.slice(0, 4).map((project, i) => (
                            <Link key={i} href={`/faculty/project-group/${project.ProjectGroupId}`} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all group block">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="font-bold text-white tracking-tight">{project.ProjectTitle}</h4>
                                        <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest">{project.ProjectGroupName}</p>
                                    </div>
                                    <span className={`text-[10px] px-2 py-1 rounded-md font-black uppercase ${project.Status === 'Cancelled' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                        {project.Status}
                                    </span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase text-neutral-500">
                                        <span>Members</span>
                                        <span>{project.Members.length}</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full bg-indigo-500`} style={{ width: `${project.Status === 'Completed' ? 100 : 50}%` }} />
                                    </div>
                                </div>
                            </Link>
                        ))}
                        {projectGroups.length === 0 && (
                            <p className="text-neutral-500 text-sm">No project groups assigned.</p>
                        )}
                    </div>
                </div>

                {/* Quick Shortcuts */}
                <div className="lg:col-span-1 rounded-[2.5rem] border border-white/10 bg-indigo-600/10 p-10">
                    <h3 className="text-2xl font-black text-white mb-8">Quick Actions</h3>
                    <div className="flex flex-col gap-3">
                        <Link href="/faculty/student/insert" className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group block">
                            <p className="text-white font-black group-hover:translate-x-1 transition-transform">Add Student</p>
                            <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest mt-1">Register new student</p>
                        </Link>
                        <Link href="/faculty/project-group/create" className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group block">
                            <p className="text-white font-black group-hover:translate-x-1 transition-transform">Create Group</p>
                            <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest mt-1">Start new project group</p>
                        </Link>
                        <Link href="/faculty/project-meeting/create" className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group block">
                            <p className="text-white font-black group-hover:translate-x-1 transition-transform">Schedule Meeting</p>
                            <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest mt-1">Plan upcoming session</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}