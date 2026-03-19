import React from 'react';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function StudentProjectDetailsPage({ searchParams }: { searchParams: Promise<{ id: string }> }) {
    const user = await getCurrentUser();
    if (!user || user.role !== 'STUDENT') redirect('/login');

    const { id } = await searchParams;
    const groupId = parseInt(id);

    if (isNaN(groupId)) {
        return (
             <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500 font-bold uppercase tracking-widest">Invalid Project ID</p>
            </div>
        );
    }

    const group = await prisma.projectGroup.findUnique({
        where: { ProjectGroupId: groupId },
        include: {
            ProjectType: true,
            GuideStaff: true,
            ConvenerStaff: true,
            ExpertStaff: true,
            Members: {
                include: {
                    Student: true
                }
            },
            Meetings: {
                include: {
                    Attendances: {
                        where: { StudentId: user.id }
                    },
                    GuideStaff: { select: { StaffName: true } }
                },
                orderBy: { MeetingDateTime: 'desc' }
            },
            Resources: {
                orderBy: { CreatedAt: 'desc' }
            },
            Suggestions: {
                include: {
                    Staff: { select: { StaffName: true } }
                },
                orderBy: { CreatedAt: 'desc' }
            }
        }
    });

    if (!group) redirect('/student/dashboard');

    // Security: Check if student is a member of this group
    const isMember = group.Members.some(m => m.StudentId === user.id);
    if (!isMember) redirect('/student/dashboard');

    return (
        <div className="min-h-screen p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Navigation & Title */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <Link href="/student/dashboard" className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4 inline-block hover:ml-1 transition-all">
                           ← Back to Dashboard
                        </Link>
                        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                            {group.ProjectTitle}
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Summary Card */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
                                Project Overview
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-1">Group Name</p>
                                        <p className="font-bold text-gray-800 dark:text-white">{group.ProjectGroupName}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-1">Status</p>
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                            group.Status === 'Completed' ? 'bg-green-500 text-white border-green-600' : 'bg-indigo-600 text-white border-indigo-700'
                                        }`}>
                                            {group.Status}
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-1">Research Area</p>
                                        <p className="font-bold text-gray-800 dark:text-white">{group.ProjectArea}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-1">Project Type</p>
                                        <p className="font-bold text-indigo-600">{group.ProjectType.Name}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 pt-8 border-t border-gray-100 dark:border-white/5">
                                <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-4">Description</p>
                                <p className="text-gray-600 dark:text-neutral-400 leading-relaxed text-sm">
                                    {group.ProjectDescription || 'No detailed description available.'}
                                </p>
                            </div>
                        </div>

                        {/* Meeting History Section */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
                                Meeting Log & Attendance
                            </h2>
                            <div className="space-y-4">
                                {group.Meetings.length > 0 ? group.Meetings.map((meeting) => (
                                    <div key={meeting.ProjectMeetingId} className="p-6 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-white dark:bg-neutral-800 rounded-2xl flex flex-col items-center justify-center text-indigo-600 font-bold border border-gray-200 dark:border-white/5">
                                                <span className="text-[10px] uppercase leading-none">{new Date(meeting.MeetingDateTime).toLocaleDateString('en-US', { month: 'short' })}</span>
                                                <span className="text-lg leading-tight">{new Date(meeting.MeetingDateTime).getDate()}</span>
                                            </div>
                                            <div>
                                                <p className="font-black text-gray-800 dark:text-white">{meeting.MeetingPurpose}</p>
                                                <p className="text-xs text-gray-500">{meeting.GuideStaff.StaffName} • {new Date(meeting.MeetingDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={`px-4 py-1.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border ${
                                                meeting.Attendances[0]?.IsPresent 
                                                ? 'bg-green-500/10 text-green-600 border-green-500/20' 
                                                : meeting.MeetingStatus === 'Completed' ? 'bg-red-500/10 text-red-600 border-red-500/20' : 'bg-gray-100 text-gray-400 border-gray-200'
                                            }`}>
                                                {meeting.MeetingStatus === 'Completed' 
                                                    ? (meeting.Attendances[0]?.IsPresent ? 'Present' : 'Absent') 
                                                    : 'Not Yet Held'}
                                            </span>
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-center py-8 text-gray-500 italic">No meetings scheduled yet.</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Team Card */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h2 className="text-lg font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight">Team Members</h2>
                            <div className="space-y-4">
                                {group.Members.map(member => (
                                    <div key={member.StudentId} className="flex items-center gap-3 py-3 border-b border-gray-50 dark:border-white/5 last:border-0">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-sm">
                                            {member.Student.StudentName.charAt(0)}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-black text-gray-800 dark:text-white truncate">
                                                {member.Student.StudentName}
                                                {member.IsGroupLeader && <span className="ml-2 text-[8px] bg-amber-500 text-white px-1.5 py-0.5 rounded-md uppercase">Leader</span>}
                                            </p>
                                            <p className="text-[10px] text-gray-500 truncate">{member.Student.Email}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Supervision Card */}
                        <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-600/30">
                            <h2 className="text-lg font-black mb-6 uppercase tracking-tight">Supervision</h2>
                            <div className="space-y-4 text-sm font-bold">
                                <div className="p-4 bg-white/10 rounded-2xl border border-white/20">
                                    <p className="text-[9px] uppercase font-black text-indigo-200 mb-1">Guide</p>
                                    <p>{group.GuideStaff?.StaffName || 'N/A'}</p>
                                </div>
                                <div className="p-4 bg-white/10 rounded-2xl border border-white/20">
                                    <p className="text-[9px] uppercase font-black text-indigo-200 mb-1">Convener</p>
                                    <p>{group.ConvenerStaff?.StaffName || 'N/A'}</p>
                                </div>
                                 <div className="p-4 bg-white/10 rounded-2xl border border-white/20">
                                    <p className="text-[9px] uppercase font-black text-indigo-200 mb-1">Internal Expert</p>
                                    <p>{group.ExpertStaff?.StaffName || 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                         {/* Resources Card */}
                         <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h2 className="text-lg font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight flex items-center justify-between">
                                Resources
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-indigo-600 transition-colors"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                            </h2>
                            <div className="space-y-3">
                                {group.Resources.length > 0 ? group.Resources.map(res => (
                                    <a 
                                        key={res.ResourceId} 
                                        href={res.Link} 
                                        target="_blank" 
                                        className="block p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-indigo-600/30 transition-all font-black"
                                    >
                                        <p className="text-xs text-gray-800 dark:text-white mb-1 truncate">{res.Title}</p>
                                        <p className="text-[8px] text-indigo-500 uppercase tracking-widest">{res.Type || 'External Link'}</p>
                                    </a>
                                )) : (
                                    <p className="text-center py-4 text-xs text-gray-400 italic">No resources added by guide.</p>
                                )}
                            </div>
                        </div>

                        {/* Suggestions Card */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h2 className="text-lg font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight">Guide Feedback</h2>
                            <div className="space-y-6">
                                {group.Suggestions.length > 0 ? group.Suggestions.map(sug => (
                                    <div key={sug.SuggestionId} className="relative pl-4 border-l-2 border-indigo-600">
                                        <p className="text-sm text-gray-700 dark:text-gray-300 italic mb-2 leading-relaxed">
                                            "{sug.Content}"
                                        </p>
                                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">
                                            {sug.Staff.StaffName || 'Faculty'} • {new Date(sug.CreatedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                )) : (
                                    <p className="text-center py-4 text-xs text-gray-400 italic">No feedback received yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
