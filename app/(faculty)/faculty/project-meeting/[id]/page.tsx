import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import React from "react";
import { getCurrentUser, isStaffAssignedToGroup } from "@/lib/auth";

export default async function ProjectMeetingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const { id } = await params;
    const meetingId = parseInt(id);

    if (isNaN(meetingId)) notFound();

    const meeting = await prisma.projectMeeting.findUnique({
        where: { ProjectMeetingId: meetingId },
        include: {
            ProjectGroup: {
                select: { ProjectGroupName: true, ProjectTitle: true }
            },
            GuideStaff: {
                select: { StaffName: true, Email: true }
            },
            Attendances: {
                include: {
                    Student: {
                        select: { StudentName: true }
                    }
                }
            }
        }
    });

    if (!meeting) notFound();

    // Authorization check
    const isAssigned = await isStaffAssignedToGroup(user.id, meeting.ProjectGroupId);
    if (!isAssigned) {
        redirect('/faculty/project-meeting');
    }

    const presentCount = meeting.Attendances.filter(a => a.IsPresent).length;

    return (
        <div className="min-h-screen p-4 md:p-8 font-sans">
            <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Navigation & Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <Link
                        href="/faculty/project-meeting"
                        className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-indigo-600 transition-all group"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-1"><path d="m15 18-6-6 6-6"/></svg>
                        Back to Meetings
                    </Link>

                    <div className="flex items-center gap-3">
                        <Link
                            href={`/faculty/project-meeting/${meetingId}/attendance`}
                            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all shadow-sm active:scale-95"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            Mark Attendance
                        </Link>
                        <Link
                            href={`/faculty/project-meeting/${meetingId}/edit`}
                            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                            Edit Details
                        </Link>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Summary Card */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <div className="flex items-center gap-2 mb-6">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                    meeting.MeetingStatus === 'Completed' 
                                    ? 'bg-green-500/10 text-green-500 border-green-500/20' 
                                    : 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20'
                                }`}>
                                    {meeting.MeetingStatus}
                                </span>
                                <span className="text-gray-400 dark:text-neutral-500 text-xs font-mono">ID: #{meeting.ProjectMeetingId}</span>
                            </div>
                            
                            <h1 className="text-3xl font-black text-gray-900 dark:text-white leading-tight mb-2">
                                {meeting.MeetingPurpose}
                            </h1>
                            <p className="text-lg text-indigo-600 dark:text-indigo-400 font-bold mb-8">
                                {meeting.ProjectGroup.ProjectGroupName}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-1">
                                    <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Date & Time</label>
                                    <p className="font-bold text-gray-800 dark:text-gray-200">
                                        {new Date(meeting.MeetingDateTime).toLocaleDateString('en-US', { 
                                            weekday: 'long', 
                                            year: 'numeric', 
                                            month: 'long', 
                                            day: 'numeric' 
                                        })}
                                        <br />
                                        <span className="text-indigo-500">
                                            {new Date(meeting.MeetingDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Location</label>
                                    <p className="font-bold text-gray-800 dark:text-gray-200">
                                        {meeting.MeetingLocation || "Not specified"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Meeting Notes */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                             <h2 className="text-lg font-black text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                                Meeting Notes & Discussion
                            </h2>
                            <div className="prose dark:prose-invert max-w-none">
                                <p className="text-gray-600 dark:text-neutral-400 whitespace-pre-wrap leading-relaxed">
                                    {meeting.MeetingNotes || "No notes recorded for this meeting."}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar: Attendance & Meta */}
                    <div className="space-y-8">
                        {/* Attendance Stats */}
                        <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-600/30 overflow-hidden relative">
                             <svg className="absolute -right-10 -bottom-10 text-white/10 w-48 h-48" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>
                             
                             <h3 className="text-lg font-black tracking-tight mb-6">Attendance Summary</h3>
                             <div className="relative z-10 space-y-6">
                                <div>
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-3xl font-black">{presentCount}</span>
                                        <span className="text-indigo-200 text-sm font-bold opacity-80">Present Students</span>
                                    </div>
                                    <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                                        {meeting.Attendances.length > 0 && (
                                            <div 
                                                className="h-full bg-white transition-all duration-1000" 
                                                style={{ width: `${(presentCount / meeting.Attendances.length) * 100}%` }}
                                            />
                                        )}
                                    </div>
                                </div>
                                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-indigo-100/60">
                                    <span>Total: {meeting.Attendances.length}</span>
                                    <span>Absent: {meeting.Attendances.length - presentCount}</span>
                                </div>
                             </div>
                        </div>

                        {/* Guide Card */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h3 className="text-xs uppercase font-black tracking-widest text-gray-400 mb-6">Meeting Supervisor</h3>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black">
                                    {meeting.GuideStaff.StaffName.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 dark:text-white leading-tight">{meeting.GuideStaff.StaffName}</p>
                                    <p className="text-xs text-gray-500 mt-1">{meeting.GuideStaff.Email}</p>
                                </div>
                            </div>
                        </div>

                        {/* Attendance List Mini */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h3 className="text-xs uppercase font-black tracking-widest text-gray-400 mb-6">Attendance Status</h3>
                            <div className="space-y-4">
                                {meeting.Attendances.length > 0 ? meeting.Attendances.map(att => (
                                    <div key={att.ProjectMeetingAttendanceId} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${att.IsPresent ? 'bg-green-500' : 'bg-red-500'}`} />
                                            <span className="text-sm font-bold text-gray-700 dark:text-gray-300 truncate">{att.Student.StudentName}</span>
                                        </div>
                                        <span className={`text-[10px] font-black uppercase tracking-tighter ${att.IsPresent ? 'text-green-600' : 'text-red-600'}`}>
                                            {att.IsPresent ? 'Pres' : 'Abs'}
                                        </span>
                                    </div>
                                )) : (
                                    <p className="text-sm text-gray-500 italic">No records yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
