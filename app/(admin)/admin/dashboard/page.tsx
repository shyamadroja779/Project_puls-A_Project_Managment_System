import React from 'react';
import { prisma } from '@/lib/prisma';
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

function IconGraduationCap({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>;
}

function IconTrendingUp({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>;
}

export default async function AdminDashboard() {
    // --- Data Fetching ---
    const [
        totalStudents,
        totalStaff,
        activeProjects,
        totalMeetings,
        recentStudents,
        recentStaff,
        upcomingMeetings,
        researchLeaders,
        projectTypesCount
    ] = await Promise.all([
        prisma.student.count(),
        prisma.staff.count(),
        prisma.projectGroup.count({ where: { Status: 'In Progress' } }),
        prisma.projectMeeting.count(),
        prisma.student.findMany({ take: 3, orderBy: { CreatedAt: 'desc' } }),
        prisma.staff.findMany({ take: 2, orderBy: { CreatedAt: 'desc' } }),
        prisma.projectMeeting.findMany({
            take: 3,
            where: { MeetingDateTime: { gte: new Date() } },
            orderBy: { MeetingDateTime: 'asc' },
            include: { ProjectGroup: true }
        }),
        prisma.staff.findMany({
            take: 2,
            orderBy: { GuideGroups: { _count: 'desc' } },
            include: { _count: { select: { GuideGroups: true } } }
        }),
        prisma.projectType.count()
    ]);

    const stats = [
        { label: "Total Students", value: totalStudents.toLocaleString(), icon: IconUsers, trend: "+12%", color: "indigo" },
        { label: "Active Staff", value: totalStaff.toLocaleString(), icon: IconGraduationCap, trend: "+3%", color: "emerald" },
        { label: "Ongoing Projects", value: activeProjects.toLocaleString(), icon: IconBriefcase, trend: "+18%", color: "blue" },
        { label: "Total Meetings", value: totalMeetings.toLocaleString(), icon: IconActivity, trend: "Stable", color: "violet" },
    ];

    const feed = [
        ...recentStudents.map(s => ({ user: s.StudentName, action: "Joined as Student", time: "New", avatar: s.StudentName })),
        ...recentStaff.map(s => ({ user: s.StaffName, action: "Joined as Staff", time: "New", avatar: s.StaffName }))
    ].slice(0, 4);

    return (
        <div className="min-h-full space-y-10 p-4 md:p-8 animate-in fade-in duration-700" >
            {/* --- Welcome Header --- */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" >
                <div className="space-y-2">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
                        System <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">Overview</span>
                    </h1>
                    <p className="text-neutral-400 text-lg font-medium">Welcome back, Administrator. Here's what's happening with Project_Plus today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                        <span className="text-sm font-bold text-neutral-300">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                </div>
            </div >

            {/* --- Stats Grid --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" >
                {stats.map((stat, i) => (
                    <div
                        key={i}
                        className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-8 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10"
                    >
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-indigo-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex items-start justify-between mb-6">
                            <div className={`p-4 rounded-2xl bg-neutral-800 text-indigo-400`}>
                                <stat.icon />
                            </div>
                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-800 text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                <IconTrendingUp className="w-3 h-3 text-emerald-500" />
                                {stat.trend}
                            </div>
                        </div>
                        <div className="space-y-1">
                            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-neutral-500">{stat.label}</h4>
                            <p className="text-4xl font-black text-white leading-none">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div >

            {/* --- Main Dashboard Content --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" >
                {/* --- Neural Focus Core --- */}
                <div className="lg:col-span-2 rounded-[2.5rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10 relative overflow-hidden group" >
                    <div className="absolute top-0 right-0 p-10 pointer-events-none opacity-20">
                        <div className="w-64 h-64 bg-indigo-500 rounded-full blur-[100px] animate-pulse" />
                    </div>

                    <div className="flex items-center justify-between mb-12 relative z-10">
                        <div className="space-y-1">
                            <h3 className="text-2xl font-black text-white flex items-center gap-3">
                                <span className="w-2 h-8 bg-gradient-to-b from-blue-500 via-indigo-500 to-violet-500 rounded-full" />
                                Institutional Synergy
                            </h3>
                            <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest">Real-time Platform Metrics</p>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Live Engine</span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                        <div className="relative w-64 h-64 flex items-center justify-center shrink-0">
                            <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-indigo-600 to-violet-700 shadow-[0_0_50px_rgba(79,70,229,0.4)] animate-pulse flex items-center justify-center border border-white/20">
                                <div className="text-center">
                                    <span className="block text-2xl font-black text-white">{Math.round((activeProjects / (totalMeetings || 1)) * 100)}%</span>
                                    <span className="block text-[8px] font-bold uppercase text-indigo-200 tracking-tighter">Engagement</span>
                                </div>
                            </div>
                            <div className="absolute w-48 h-48 rounded-full border border-white/5 animate-[spin_10s_linear_infinite]" />
                            <div className="absolute w-64 h-64 rounded-full border border-white/5 animate-[spin_15s_linear_infinite_reverse]" />
                        </div>

                        <div className="flex-1 w-full space-y-6">
                            {[
                                { label: "Project Types", value: Math.min(projectTypesCount * 20, 100), color: "blue", tag: "Diverse" },
                                { label: "Meeting Momentum", value: Math.min(totalMeetings * 5, 100), color: "indigo", tag: "Active" },
                                { label: "Growth Rate", value: 42, color: "violet", tag: "Growing" },
                            ].map((focus, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="flex justify-between items-center px-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-white">{focus.label}</span>
                                            <span className={`text-[8px] px-2 py-0.5 rounded-md text-indigo-400 font-black uppercase`}>{focus.tag}</span>
                                        </div>
                                        <span className="text-sm font-black text-neutral-400">{focus.value}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden p-[1px]">
                                        <div
                                            className={`h-full rounded-full bg-indigo-500 transition-all duration-1000 delay-300`}
                                            style={{ width: `${focus.value}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div >

                {/* --- Recent Activity Feed --- */}
                <div className="lg:col-span-1 rounded-[2.5rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10 flex flex-col h-full" >
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-2xl font-black text-white flex items-center gap-3">
                            <span className="w-2 h-8 bg-indigo-500 rounded-full" />
                            Recent Feed
                        </h3>
                    </div>

                    <div className="space-y-8 flex-1">
                        {feed.map((activity, i) => (
                            <div key={i} className="flex items-center gap-4 group">
                                <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-neutral-800 border border-white/5 shrink-0">
                                    <img
                                        src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${activity.avatar}`}
                                        alt={activity.user}
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-white font-bold truncate">
                                        {activity.user} <span className="font-medium text-neutral-500">{activity.action}</span>
                                    </p>
                                    <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest mt-1">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Link href="/admin/student" className="w-full mt-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black text-center uppercase tracking-widest text-neutral-500 hover:bg-white/10 transition-all">
                        View All Students
                    </Link>
                </div >
            </div >

            {/* --- Second Row: Deadlines & Quick Actions --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" >
                {/* --- Upcoming Meetings --- */}
                <div className="lg:col-span-1 rounded-[2.5rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10" >
                    <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                        <span className="w-2 h-6 bg-red-500 rounded-full" />
                        Upcoming Meetings
                    </h3>
                    <div className="space-y-4">
                        {upcomingMeetings.length > 0 ? upcomingMeetings.map((item, i) => (
                            <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-white font-bold text-sm tracking-tight">{item.ProjectGroup?.ProjectGroupName || "System Meeting"}</span>
                                    <span className={`text-[9px] font-black uppercase tracking-widest text-indigo-400`}>
                                        {item.MeetingStatus}
                                    </span>
                                </div>
                                <p className="text-xs text-neutral-500 font-bold">{new Date(item.MeetingDateTime).toLocaleDateString()} {new Date(item.MeetingDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                            </div>
                        )) : (
                            <div className="text-center py-8 text-neutral-500 text-sm italic">
                                No upcoming meetings scheduled.
                            </div>
                        )}
                    </div>
                </div >

                {/* --- Quick Actions --- */}
                <div className="lg:col-span-2 rounded-[2.5rem] border border-white/10 bg-indigo-600/10 p-10" >
                    <h3 className="text-2xl font-black text-white mb-8">Quick Management</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Link href="/admin/student/insert" className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group">
                            <p className="text-white font-black group-hover:translate-x-1 transition-transform">Register Student</p>
                            <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest mt-1">Add new learner</p>
                        </Link>
                        <Link href="/admin/faculty/insert" className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group">
                            <p className="text-white font-black group-hover:translate-x-1 transition-transform">Onboard Faculty</p>
                            <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest mt-1">Expert registration</p>
                        </Link>
                        <Link href="/admin/projecttype" className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group">
                            <p className="text-white font-black group-hover:translate-x-1 transition-transform">Project Types</p>
                            <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest mt-1">Manage categories</p>
                        </Link>
                    </div>
                </div >
            </div >

            {/* --- Third Row: Faculty Leaders --- */}
            <div className="grid grid-cols-1 gap-8" >
                <div className="rounded-[2.5rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10" >
                    <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                        <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full" />
                        Supervision Leaders
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {researchLeaders.map((leader, i) => (
                            <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col items-center text-center group">
                                <div className="relative w-20 h-20 mb-6">
                                    <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <img
                                        src={`https://api.dicebear.com/9.x/notionists/svg?seed=${leader.StaffName}`}
                                        alt={leader.StaffName}
                                        className="relative w-full h-full rounded-2xl object-cover border border-white/10"
                                    />
                                </div>
                                <h4 className="text-lg font-bold text-white mb-1 truncate w-full">{leader.StaffName}</h4>
                                <p className="text-xs font-black uppercase text-blue-400 tracking-widest mb-4">{leader.Role}</p>
                                <div className="px-4 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-400 font-bold">
                                    {leader._count.GuideGroups} Projects
                                </div>
                            </div>
                        ))}
                        {researchLeaders.length === 0 && (
                            <div className="col-span-full py-10 text-center text-neutral-500">
                                No faculty leaders found in the system.
                            </div>
                        )}
                    </div>
                </div >
            </div >
        </div>
    );
}

