import React from 'react';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function StudentDashboard() {
    const user = await getCurrentUser();
    if (!user || user.role !== 'STUDENT') redirect('/login');

    const studentId = user.id;

    // Fetch projects where student is a member
    const projectMemberships = await prisma.projectGroupMember.findMany({
        where: { StudentId: studentId },
        include: {
            ProjectGroup: {
                include: {
                    ProjectType: true,
                    GuideStaff: {
                        select: { StaffName: true, Email: true }
                    },
                    Members: {
                        include: {
                            Student: {
                                select: { StudentName: true, Email: true }
                            }
                        }
                    },
                    Meetings: {
                        include: {
                            GuideStaff: {
                                select: { StaffName: true }
                            },
                            Attendances: {
                                where: { StudentId: studentId }
                            }
                        },
                        orderBy: {
                            MeetingDateTime: 'desc'
                        }
                    }
                }
            }
        }
    });

    // Stats calculation and Flatten Meetings for the list
    const totalProjects = projectMemberships.length;
    
    let totalAttended = 0;
    let totalPending = 0;
    const allMeetings: any[] = [];

    projectMemberships.forEach(membership => {
        membership.ProjectGroup.Meetings.forEach(meeting => {
            // Add group name for context in the meeting list
            const meetingWithProject = {
                ...meeting,
                ProjectGroupName: membership.ProjectGroup.ProjectGroupName,
                ProjectTitle: membership.ProjectGroup.ProjectTitle
            };
            allMeetings.push(meetingWithProject);

            if (meeting.MeetingStatus === 'Completed') {
                if (meeting.Attendances.some(a => a.IsPresent)) {
                    totalAttended++;
                }
            } else {
                totalPending++;
            }
        });
    });

    // Sort all meetings by date (newest first)
    allMeetings.sort((a, b) => new Date(b.MeetingDateTime).getTime() - new Date(a.MeetingDateTime).getTime());

    const pendingMeetings = allMeetings.filter(m => m.MeetingStatus !== 'Completed');
    const completedMeetings = allMeetings.filter(m => m.MeetingStatus === 'Completed');

    return (
        <div className="min-h-screen p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Welcome Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                            Student <span className="text-indigo-600">Dashboard</span>
                        </h1>
                        <p className="text-gray-500 dark:text-neutral-400 mt-2">
                            Welcome back! Track your project progress and meeting attendance here.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="px-5 py-3 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-2xl shadow-sm">
                            <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest leading-none mb-1">Assigned Projects</p>
                            <p className="text-2xl font-black text-indigo-600">{totalProjects}</p>
                        </div>
                         <div className="px-5 py-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-500/20">
                            <p className="text-[10px] uppercase font-black text-indigo-100 tracking-widest leading-none mb-1">Attended</p>
                            <p className="text-2xl font-black">{totalAttended}</p>
                        </div>
                        <div className="px-5 py-3 bg-amber-500 text-white rounded-2xl shadow-lg shadow-amber-500/20">
                            <p className="text-[10px] uppercase font-black text-amber-100 tracking-widest leading-none mb-1">Pending</p>
                            <p className="text-2xl font-black">{totalPending}</p>
                        </div>
                    </div>
                </div>

                {/* Projects Section */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                        <div className="w-2 h-8 bg-indigo-600 rounded-full" />
                        My Projects
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {projectMemberships.length > 0 ? projectMemberships.map((membership) => {
                            const group = membership.ProjectGroup;
                            return (
                                <div 
                                    key={group.ProjectGroupId}
                                    className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 hover:shadow-2xl transition-all group relative overflow-hidden"
                                >
                                    {/* Status Badge */}
                                    <div className={`absolute top-0 right-0 px-6 py-2 rounded-bl-3xl text-[10px] font-black uppercase tracking-widest ${
                                        group.Status === 'Completed' ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white'
                                    }`}>
                                        {group.Status}
                                    </div>

                                    <div className="flex items-center gap-2 mb-6">
                                        <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-500/20">
                                            {group.ProjectType.Name}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight mb-2">
                                        {group.ProjectTitle}
                                    </h3>
                                    <p className="text-sm font-bold text-indigo-500 mb-6 uppercase tracking-wider">
                                        {group.ProjectGroupName}
                                    </p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                        <div>
                                            <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-3">Guide / Supervisor</p>
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center justify-center text-indigo-500 font-bold border border-gray-100 dark:border-white/5">
                                                    {group.GuideStaff?.StaffName.charAt(0) || 'G'}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-gray-800 dark:text-white">{group.GuideStaff?.StaffName || 'Unassigned'}</p>
                                                    <p className="text-xs text-gray-500 dark:text-neutral-500">{group.GuideStaff?.Email}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-3">Project Area</p>
                                            <p className="text-sm font-bold text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-white/5 px-4 py-2 rounded-xl border border-gray-100 dark:border-white/5">
                                                {group.ProjectArea}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Team Members */}
                                    <div className="mb-8 p-6 bg-gray-50 dark:bg-white/5 rounded-3xl border border-gray-100 dark:border-white/5">
                                        <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-4">Team Members</p>
                                        <div className="flex flex-wrap gap-4">
                                            {group.Members.map((m) => (
                                                <div 
                                                    key={m.StudentId}
                                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl border ${
                                                        m.StudentId === studentId 
                                                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20' 
                                                        : 'bg-white dark:bg-neutral-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10'
                                                    }`}
                                                >
                                                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black ${
                                                        m.StudentId === studentId ? 'bg-white/20' : 'bg-indigo-500 text-white'
                                                    }`}>
                                                        {m.Student.StudentName.charAt(0)}
                                                    </div>
                                                    <span className="text-xs font-bold truncate max-w-[100px]">
                                                        {m.StudentId === studentId ? 'You' : m.Student.StudentName}
                                                        {m.IsGroupLeader && ' (L)'}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <Link 
                                            href={`/student/project?id=${group.ProjectGroupId}`}
                                            className="flex-1 py-4 bg-gray-900 dark:bg-white text-white dark:text-black rounded-2xl text-center font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-all active:scale-95"
                                        >
                                            View Project Detailed File
                                        </Link>
                                    </div>
                                </div>
                            );
                        }) : (
                            <div className="col-span-full py-24 text-center bg-gray-50 dark:bg-neutral-900 border-2 border-dashed border-gray-200 dark:border-white/5 rounded-[3rem]">
                                <h3 className="text-xl font-bold text-gray-400 italic">No projects assigned yet.</h3>
                            </div>
                        )}
                    </div>
                </div>
                {/* Meetings Section */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Pending Meetings */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                            <div className="w-2 h-8 bg-amber-500 rounded-full" />
                            Pending Meetings
                        </h2>
                        <div className="space-y-4">
                            {pendingMeetings.length > 0 ? pendingMeetings.map((meeting) => (
                                <div key={meeting.ProjectMeetingId} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="space-y-1">
                                            <p className="text-[10px] uppercase font-black text-amber-500 tracking-widest">{meeting.ProjectGroupName}</p>
                                            <h4 className="text-lg font-black text-gray-900 dark:text-white">{meeting.MeetingPurpose}</h4>
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-widest border border-amber-100 dark:border-amber-500/20">
                                            Upcoming
                                        </span>
                                    </div>
                                    
                                    {meeting.Description && (
                                        <p className="text-sm text-gray-600 dark:text-neutral-400 mb-4 bg-gray-50/50 dark:bg-neutral-800/50 p-3 rounded-xl border border-gray-100 dark:border-white/5 italic">
                                            {meeting.Description}
                                        </p>
                                    )}

                                    <div className="grid grid-cols-2 gap-4 text-sm mt-4 pt-4 border-t border-gray-50 dark:border-white/5">
                                        <div className="space-y-1">
                                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none">Date & Time</p>
                                            <p className="font-bold text-gray-700 dark:text-neutral-300">
                                                {new Date(meeting.MeetingDateTime).toLocaleDateString()} at {new Date(meeting.MeetingDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none">Location</p>
                                            <p className="font-bold text-gray-700 dark:text-neutral-300">{meeting.MeetingLocation || 'TBD'}</p>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="py-12 text-center bg-gray-50 dark:bg-neutral-900/50 rounded-3xl border border-dashed border-gray-200 dark:border-white/5">
                                    <p className="text-sm font-bold text-gray-400 italic">No pending meetings.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Completed Meetings */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                            <div className="w-2 h-8 bg-green-500 rounded-full" />
                            Completed Meetings
                        </h2>
                        <div className="space-y-4">
                            {completedMeetings.length > 0 ? completedMeetings.map((meeting) => {
                                const isPresent = meeting.Attendances.some((a: any) => a.IsPresent);
                                return (
                                    <div key={meeting.ProjectMeetingId} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-3xl p-6 shadow-sm opacity-80 hover:opacity-100 transition-all">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="space-y-1">
                                                <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">{meeting.ProjectGroupName}</p>
                                                <h4 className="text-lg font-black text-gray-900 dark:text-white">{meeting.MeetingPurpose}</h4>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                                isPresent 
                                                ? 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 border-green-100 dark:border-green-500/20' 
                                                : 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-100 dark:border-red-500/20'
                                            }`}>
                                                {isPresent ? 'Present' : 'Absent'}
                                            </span>
                                        </div>

                                        {(meeting.MeetingNotes || meeting.Description) && (
                                            <div className="mb-4 space-y-3">
                                                {meeting.Description && (
                                                    <p className="text-sm text-gray-600 dark:text-neutral-400 italic">
                                                        <span className="font-black text-[10px] uppercase text-gray-400 block mb-1">Objective:</span>
                                                        {meeting.Description}
                                                    </p>
                                                )}
                                                {meeting.MeetingNotes && (
                                                    <div className="bg-indigo-50/30 dark:bg-indigo-500/5 p-4 rounded-2xl border border-indigo-100/50 dark:border-indigo-500/10">
                                                        <span className="font-black text-[10px] uppercase text-indigo-500 block mb-2 tracking-widest">Faculty Notes & Feedback:</span>
                                                        <p className="text-sm text-gray-700 dark:text-neutral-300 leading-relaxed font-medium">
                                                            {meeting.MeetingNotes}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <div className="flex items-center gap-6 text-sm mt-4 pt-4 border-t border-gray-50 dark:border-white/5">
                                            <div className="space-y-1">
                                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none">Date</p>
                                                <p className="font-bold text-gray-700 dark:text-neutral-300">
                                                    {new Date(meeting.MeetingDateTime).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="space-y-1 flex-1">
                                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none">Guide Staff</p>
                                                <p className="font-bold text-gray-700 dark:text-neutral-300">{meeting.GuideStaff?.StaffName}</p>
                                            </div>
                                            {meeting.Attendances[0]?.AttendanceRemarks && (
                                                <div className="space-y-1 flex-[2]">
                                                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none">Remarks</p>
                                                    <p className="text-xs text-gray-500 dark:text-neutral-500 italic truncate max-w-[200px]">{meeting.Attendances[0].AttendanceRemarks}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            }) : (
                                <div className="py-12 text-center bg-gray-50 dark:bg-neutral-900/50 rounded-3xl border border-dashed border-gray-200 dark:border-white/5">
                                    <p className="text-sm font-bold text-gray-400 italic">No meeting history yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}