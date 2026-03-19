import React from 'react'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import DeleteFacultyButton from './DeleteFacultyButton'

// --- Icon Components ---
function IconMail({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>;
}
function IconPhone({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
}
function IconCalendar({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>;
}
function IconArrowLeft({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>;
}
function IconEdit({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>;
}
function IconBriefcase({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>;
}
function IconMessage({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
}
function IconAward({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 15 5 5V5L12 2 7 5v15z" /></svg>;
}

export default async function AdminFacultyDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const faculty = await prisma.staff.findFirst({
        where: {
            StaffId: parseInt(id)
        },
        include: {
            _count: {
                select: {
                    GuideGroups: true,
                    GuideMeetings: true,
                    Suggestions: true
                }
            },
            GuideGroups: {
                take: 5,
                include: {
                    ProjectType: true
                },
                orderBy: {
                    Created: 'desc'
                }
            }
        }
    });

    if (!faculty) {
        return notFound();
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Actions */}
            <div className="flex items-center justify-between">
                <Link
                    href="/admin/faculty"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium group text-gray-700 dark:text-neutral-400"
                >
                    <IconArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to Directory
                </Link>

                <div className="flex items-center gap-3">
                    <button
                        className="p-3 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-full transition-all group"
                        title="Send Message"
                    >
                        <IconMessage className="group-hover:scale-110 transition-transform w-5 h-5" />
                    </button>
                    <Link
                        href={`/admin/faculty/${faculty.StaffId}/edit`}
                        className="p-3 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 rounded-full transition-all group"
                        title="Edit Faculty"
                    >
                        <IconEdit className="group-hover:scale-110 transition-transform w-5 h-5" />
                    </Link>
                    <DeleteFacultyButton facultyId={faculty.StaffId} facultyName={faculty.StaffName} isActive={faculty.isActive} />
                </div>
            </div>

            {/* Profile Hero section */}
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-neutral-900/40 backdrop-blur-2xl shadow-2xl">
                {/* Decorative backgrounds */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-500/20 blur-[120px] pointer-events-none rounded-full" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/20 blur-[120px] pointer-events-none rounded-full" />

                <div className="relative p-8 md:p-14 flex flex-col md:flex-row items-center gap-10 md:gap-16 text-center md:text-left">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-indigo-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                        <div className={`relative w-44 h-44 md:w-56 md:h-56 rounded-full border-8 border-white/5 overflow-hidden bg-neutral-800 shadow-2xl transition-transform duration-500 group-hover:scale-105 ${!faculty.isActive ? 'grayscale opacity-50' : ''}`}>
                            <img
                                src={`https://api.dicebear.com/9.x/micah/svg?seed=${faculty.StaffName}`}
                                alt={faculty.StaffName}
                                className="w-full h-full object-cover pt-4"
                            />
                        </div>
                        <div className={`absolute bottom-4 right-4 w-8 h-8 rounded-full border-4 border-neutral-900 shadow-lg ${faculty.isActive ? 'bg-indigo-500' : 'bg-red-500'}`} />
                    </div>

                    <div className="flex-1 space-y-6">
                        <div className="space-y-2">
                            <div className="inline-flex px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
                                Faculty Registry
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-white/40 leading-none text-white">
                                {faculty.StaffName}
                            </h1>
                        </div>

                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                            <a href={`mailto:${faculty.Email}`} className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors group">
                                <IconMail className="text-indigo-400 w-5 h-5 group-hover:scale-110 transition-transform" />
                                <span className="text-sm font-medium opacity-80 text-white">{faculty.Email}</span>
                            </a>
                            <a href={`tel:${faculty.Phone}`} className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors group">
                                <IconPhone className="text-indigo-400 w-5 h-5 group-hover:scale-110 transition-transform" />
                                <span className="text-sm font-medium opacity-80 text-white">{faculty.Phone}</span>
                            </a>
                        </div>

                        <div className="flex flex-wrap justify-center md:justify-start gap-2">
                            <span className="px-4 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold">
                                {faculty.Role}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Primary Info Card */}
                    <div className="rounded-[2rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <IconBriefcase className="w-32 h-32 text-white" />
                        </div>

                        <h3 className="text-2xl font-black mb-10 flex items-center gap-3 text-white">
                            <span className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                            Academic Profile
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-white">
                            <div className="space-y-2">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-black">Role & Designation</p>
                                <p className="text-xl font-bold">{faculty.Role}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-black">Member Since</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                                        <IconCalendar className="w-5 h-5 text-indigo-400" />
                                    </div>
                                    <p className="text-xl font-bold text-neutral-200">
                                        {new Date(faculty.CreatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-black">Staff Identification</p>
                                <p className="text-xl font-mono dark:bg-white/5 w-fit px-3 py-1 rounded-lg">#FAC-{faculty.StaffId.toString().padStart(4, '0')}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-black">Status</p>
                                <div className="flex items-center gap-3">
                                    <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-bold ${faculty.isActive
                                        ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                                        : 'bg-red-500/10 border-red-500/20 text-red-400'
                                        }`}>
                                        <div className={`w-2 h-2 rounded-full ${faculty.isActive ? 'bg-indigo-500 animate-pulse' : 'bg-red-500'}`} />
                                        {faculty.isActive ? 'Active' : 'Inactive'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Biography / Statement */}
                    <div className="rounded-[2rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3 text-white">
                            <span className="w-2 h-8 bg-gradient-to-b from-violet-500 to-indigo-500 rounded-full" />
                            Professional Biography
                        </h3>
                        <p className="text-lg text-neutral-400 leading-relaxed font-medium">
                            {faculty.Description || "No professional biography has been provided for this faculty member. They are currently serving in an academic capacity within their designated role and department."}
                        </p>
                    </div>

                    {/* Guided Projects Section */}
                    <div className="rounded-[2rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10">
                        <h3 className="text-2xl font-black mb-8 flex items-center justify-between text-white">
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full" />
                                Guided Projects
                            </div>
                            <span className="text-sm font-bold text-indigo-400 bg-indigo-500/10 px-4 py-1.5 rounded-full border border-indigo-500/20">
                                {faculty._count.GuideGroups} Total
                            </span>
                        </h3>
                        {faculty.GuideGroups.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {faculty.GuideGroups.map((group) => (
                                    <Link
                                        key={group.ProjectGroupId}
                                        href={`/admin/projectgroup/${group.ProjectGroupId}`}
                                        className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group text-white"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-[10px] font-black uppercase text-indigo-400">{group.ProjectType.Name}</span>
                                            <span className="text-[10px] font-bold text-neutral-500">#{group.ProjectGroupId}</span>
                                        </div>
                                        <h4 className="font-bold group-hover:text-indigo-400 transition-colors line-clamp-1">{group.ProjectGroupName}</h4>
                                        <p className="text-xs text-neutral-500 mt-1 line-clamp-1">{group.ProjectTitle}</p>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 rounded-2xl bg-white/5 border border-dashed border-white/10">
                                <p className="text-neutral-500 font-medium italic">No projects guided yet.</p>
                            </div>
                        )}
                        {faculty._count.GuideGroups > 5 && (
                            <Link href="/admin/projectgroup" className="inline-block mt-6 text-sm font-bold text-indigo-400 hover:text-indigo-300">
                                View All Projects &rarr;
                            </Link>
                        )}
                    </div>

                    {/* System Activity */}
                    <div className="rounded-[2rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10">
                        <h3 className="text-2xl font-black mb-8 flex items-center justify-between text-white">
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full" />
                                Platform Contributions
                            </div>
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 text-center">
                                <p className="text-xl font-black text-indigo-400 mb-1">{faculty._count.GuideMeetings}</p>
                                <p className="text-[10px] font-bold uppercase text-neutral-500 tracking-widest">Meetings</p>
                            </div>
                            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 text-center">
                                <p className="text-xl font-black text-violet-400 mb-1">{faculty._count.Suggestions}</p>
                                <p className="text-[10px] font-bold uppercase text-neutral-500 tracking-widest">Suggestions</p>
                            </div>
                            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 text-center">
                                <p className="text-xl font-black text-emerald-400 mb-1">{Math.round((faculty._count.GuideMeetings + faculty._count.Suggestions) / 2)}</p>
                                <p className="text-[10px] font-bold uppercase text-neutral-500 tracking-widest">Impact Score</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Column */}
                <div className="space-y-8">
                    {/* Fast Stats Card */}
                    <div className="rounded-[2.5rem] p-[1px] bg-gradient-to-br from-indigo-500/40 via-violet-500/40 to-purple-500/40 shadow-2xl shadow-indigo-500/10">
                        <div className="rounded-[2.5rem] bg-neutral-950/90 backdrop-blur-xl p-10 h-full flex flex-col items-center text-center">
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-xl shadow-indigo-600/30 mb-6">
                                <IconAward className="w-10 h-10" />
                            </div>
                            <p className="text-sm font-black uppercase tracking-[0.3em] text-indigo-400 mb-2">Faculty Level</p>
                            <h4 className="text-6xl font-black text-white leading-none mb-1">
                                {faculty._count.GuideGroups > 10 ? 'P1' : faculty._count.GuideGroups > 5 ? 'P2' : 'P3'}
                            </h4>
                            <p className="text-neutral-500 font-bold">Academic Achievement</p>
                        </div>
                    </div>

                    {/* Performance Metrics */}
                    <div className="rounded-[2rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-10 text-white">
                        <h4 className="text-xl font-black mb-8 tracking-tight">System Metrics</h4>
                        <div className="space-y-8">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-black uppercase tracking-widest text-neutral-500">Mentorship Index</span>
                                    <span className="text-sm font-black text-indigo-400">{Math.min(faculty._count.GuideGroups * 10, 100)}%</span>
                                </div>
                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden p-[1px]">
                                    <div 
                                        className="bg-gradient-to-r from-indigo-600 to-violet-400 h-full rounded-full shadow-[0_0_15px_rgba(79,70,229,0.3)] transition-all duration-1000" 
                                        style={{ width: `${Math.min(faculty._count.GuideGroups * 10, 100)}%` }}
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-black uppercase tracking-widest text-neutral-500">Participation</span>
                                    <span className="text-sm font-black text-violet-400">{Math.min(faculty._count.GuideMeetings * 5, 100)}%</span>
                                </div>
                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden p-[1px]">
                                    <div 
                                        className="bg-gradient-to-r from-violet-600 to-indigo-400 h-full rounded-full transition-all duration-1000" 
                                        style={{ width: `${Math.min(faculty._count.GuideMeetings * 5, 100)}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Info */}
                    <div className="rounded-[2rem] border border-white/10 bg-neutral-900/30 backdrop-blur-md p-6 text-white">
                        <div className="space-y-4">
                            <div className="bg-white/5 rounded-2xl p-4 flex justify-between items-center border border-white/5">
                                <p className="text-[10px] font-black uppercase text-neutral-500">Staff ID</p>
                                <p className="text-sm font-black text-indigo-400">#FAC-{id}</p>
                            </div>
                            <div className="bg-white/5 rounded-2xl p-4 flex justify-between items-center border border-white/5">
                                <p className="text-[10px] font-black uppercase text-neutral-500">Staff Phone</p>
                                <p className="text-sm font-black text-white">{faculty.Phone}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

