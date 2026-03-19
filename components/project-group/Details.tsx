import React from 'react';
import Link from 'next/link';
import { ProjectStatusManager, ResourceForm, SuggestionForm } from './Actions';

interface Member {
    StudentId: number;
    Student: {
        StudentName: string;
        Email: string;
    };
    IsGroupLeader: boolean;
    StudentCGPA: number | null;
}

interface Meeting {
    ProjectMeetingId: number;
    MeetingDateTime: string;
    MeetingPurpose: string;
    MeetingStatus: string;
    GuideStaff: {
        StaffName: string;
    };
    Attendances: {
        IsPresent: boolean;
        Student: {
            StudentName: string;
        };
    }[];
}

interface ProjectResource {
    ResourceId: number;
    Title: string;
    Link: string;
    Type: string | null;
}

interface ProjectSuggestion {
    SuggestionId: number;
    Content: string;
    CreatedAt: string;
    Staff: {
        StaffName: string;
    };
}

interface ProjectGroupDetailsProps {
    group: {
        ProjectGroupId: number;
        ProjectGroupName: string;
        ProjectTitle: string;
        ProjectArea: string;
        ProjectDescription: string | null;
        Status: string;
        ProjectType: {
            Name: string;
        };
        GuideStaffId: number | null;
        ConvenerStaffId?: number | null;
        ExpertStaffId?: number | null;
        GuideStaffName: string | null;
        ConvenerStaff?: {
            StaffName: string;
        } | null;
        ExpertStaff?: {
            StaffName: string;
        } | null;
        Members: Member[];
        Meetings: Meeting[];
        Resources: ProjectResource[];
        Suggestions: ProjectSuggestion[];
    };
    baseUrl: string;
    role: 'ADMIN' | 'FACULTY';
    canManage?: boolean;
}

export default function ProjectGroupDetails({ group, baseUrl, role, canManage = false }: ProjectGroupDetailsProps) {
    const totalMeetings = group.Meetings.length;
    const completedMeetings = group.Meetings.filter(m => m.MeetingStatus === 'Completed').length;
    const totalAttendancesPossible = completedMeetings * group.Members.length;
    const actualPresentAttendances = group.Meetings
        .filter(m => m.MeetingStatus === 'Completed')
        .reduce((acc, current) => acc + current.Attendances.filter(a => a.IsPresent).length, 0);
    
    const overallAttendanceProgress = totalAttendancesPossible > 0 
        ? Math.round((actualPresentAttendances / totalAttendancesPossible) * 100) 
        : 0;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                            group.Status === 'Completed' 
                            ? 'bg-green-500 text-white border-green-600' 
                            : 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20'
                        }`}>
                            {group.Status}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] font-black uppercase tracking-widest border border-indigo-500/20">
                            {group.ProjectType.Name}
                        </span>
                        <span className="text-gray-400 dark:text-neutral-500 text-xs font-mono">
                            ID: #{group.ProjectGroupId}
                        </span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                        {group.ProjectGroupName}
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    {(role === 'ADMIN' || canManage) && (
                        <>
                            {role === 'FACULTY' && (
                                <ProjectStatusManager groupId={group.ProjectGroupId} currentStatus={group.Status} />
                            )}
                            <Link
                                href={`${baseUrl}/${group.ProjectGroupId}/edit`}
                                className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-white font-bold rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all shadow-sm"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                                Edit Group
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            Project Information
                        </h2>
                        
                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 dark:text-neutral-500 mb-1 block">Project Title</label>
                                <p className="text-xl font-bold text-gray-800 dark:text-neutral-200 leading-snug">
                                    {group.ProjectTitle}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 dark:text-neutral-500 mb-1 block">Research Area</label>
                                    <p className="font-semibold text-gray-700 dark:text-neutral-300">
                                        {group.ProjectArea}
                                    </p>
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 dark:text-neutral-500 mb-1 block">Guide / Supervisor</label>
                                    <p className="font-semibold text-gray-700 dark:text-neutral-300">
                                        {group.GuideStaffName || 'Not Assigned'}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 dark:text-neutral-500 mb-1 block">Description</label>
                                <p className="text-gray-600 dark:text-neutral-400 leading-relaxed">
                                    {group.ProjectDescription || 'No description provided for this project.'}
                                </p>
                            </div>
                        </div>
                    </section>
                    
                    {/* Resources Section */}
                    <section id="resources" className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            Project Resources
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            {group.Resources.length > 0 ? group.Resources.map(res => (
                                <a 
                                    key={res.ResourceId}
                                    href={res.Link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-5 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 flex items-center justify-between group/res hover:bg-white dark:hover:bg-white/10 transition-all hover:shadow-xl hover:shadow-indigo-500/5"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-2xl bg-white dark:bg-neutral-800 flex items-center justify-center text-indigo-500 shadow-sm">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{res.Title}</p>
                                            <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mt-1">{res.Type || 'Link'}</p>
                                        </div>
                                    </div>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300 group-hover/res:text-indigo-500 transition-colors"><path d="m9 18 6-6-6-6"/></svg>
                                </a>
                            )) : (
                                <p className="col-span-full text-sm text-gray-500 italic py-4">No resources shared yet.</p>
                            )}
                        </div>
                        {(role === 'ADMIN' || canManage) && <ResourceForm groupId={group.ProjectGroupId} />}
                    </section>

                    {/* Suggestions Section */}
                    <section className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            Guide Suggestions & Advice
                        </h2>
                        
                        <div className="space-y-6 mb-8">
                            {group.Suggestions.length > 0 ? group.Suggestions.map(sug => (
                                <div key={sug.SuggestionId} className="flex gap-4">
                                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex-shrink-0 flex items-center justify-center text-white text-[10px] font-black">
                                        {sug.Staff.StaffName?.charAt(0) || 'F'}
                                    </div>
                                    <div className="flex-1">
                                        <div className="p-5 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                                            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed italic">
                                                "{sug.Content}"
                                            </p>
                                        </div>
                                        <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mt-2 ml-2">
                                            {sug.Staff.StaffName || "Faculty"} • {new Date(sug.CreatedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-sm text-gray-500 italic">No suggestions posted yet.</p>
                            )}
                        </div>

                        {(role === 'ADMIN' || canManage) && (
                            <div className="border-t border-gray-100 dark:border-white/5 pt-8">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-indigo-500 mb-4 block">New Suggestion</label>
                                <SuggestionForm groupId={group.ProjectGroupId} />
                            </div>
                        )}
                    </section>

                    {/* Meetings & Attendance History */}
                    <section className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                Meeting & Attendance History
                            </h2>
                            <Link 
                                href={role === 'FACULTY' ? '/faculty/project-meeting/create' : '#'}
                                className="text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 transition-colors"
                            >
                                {(role === 'ADMIN' || canManage) && '+ Schedule New'}
                            </Link>
                        </div>

                        <div className="space-y-4">
                            {group.Meetings.length > 0 ? group.Meetings.map((meeting) => {
                                const presentCount = meeting.Attendances.filter(a => a.IsPresent).length;
                                return (
                                    <div 
                                        key={meeting.ProjectMeetingId}
                                        className="p-5 rounded-3xl border border-gray-100 dark:border-white/5 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-white/5 flex flex-col items-center justify-center text-indigo-600 dark:text-indigo-400">
                                                <span className="text-[10px] font-black leading-none">{new Date(meeting.MeetingDateTime).toLocaleDateString('en-US', { month: 'short' })}</span>
                                                <span className="text-lg font-black">{new Date(meeting.MeetingDateTime).getDate()}</span>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 dark:text-white leading-tight">
                                                    {meeting.MeetingPurpose}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1 font-medium">
                                                    Guide: {meeting.GuideStaff.StaffName} • {meeting.MeetingStatus}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-6">
                                            <div className="flex flex-col items-end">
                                                <span className="text-[8px] uppercase font-bold text-gray-400 tracking-widest">Attendance</span>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className={`text-sm font-black ${presentCount === group.Members.length ? 'text-green-500' : 'text-indigo-500'}`}>
                                                        {presentCount}/{group.Members.length}
                                                    </span>
                                                    <div className="w-16 h-1.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                        <div 
                                                            className={`h-full ${presentCount === group.Members.length ? 'bg-green-500' : 'bg-indigo-500'}`} 
                                                            style={{ width: `${(presentCount / group.Members.length) * 100}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <Link 
                                                href={role === 'FACULTY' ? `/faculty/project-meeting/${meeting.ProjectMeetingId}` : `/admin/project-meeting/${meeting.ProjectMeetingId}`}
                                                className="p-3 rounded-2xl bg-gray-100 dark:bg-white/5 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all active:scale-95"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                                            </Link>
                                        </div>
                                    </div>
                                );
                            }) : (
                                <div className="py-12 text-center border-2 border-dashed border-gray-100 dark:border-white/5 rounded-[2rem]">
                                    <p className="text-gray-500 font-medium">No meetings held for this group yet.</p>
                                </div>
                            )}
                        </div>
                    </section>

                    <section className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            Committee Details
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-6 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-indigo-500 mb-2 block">Convener</label>
                                <p className="text-lg font-bold text-gray-800 dark:text-white">
                                    {group.ConvenerStaff?.StaffName || 'TBD'}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-neutral-500 mt-1">Project Oversight</p>
                            </div>
                            <div className="p-6 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-purple-500 mb-2 block">Internal Expert</label>
                                <p className="text-lg font-bold text-gray-800 dark:text-white">
                                    {group.ExpertStaff?.StaffName || 'TBD'}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-neutral-500 mt-1">Technical Evaluation</p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sidebar: Members */}
                <div className="space-y-8">
                    <section className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            Group Members
                        </h2>
                        <div className="space-y-4">
                            {group.Members.map((member) => (
                                <div 
                                    key={member.StudentId}
                                    className="relative p-5 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 group/member transition-all hover:bg-white dark:hover:bg-white/10 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20">
                                            {member.Student.StudentName.charAt(0)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <p className="font-bold text-gray-900 dark:text-white truncate">
                                                    {member.Student.StudentName}
                                                </p>
                                                {member.IsGroupLeader && (
                                                    <span className="px-1.5 py-0.5 rounded-md bg-yellow-500/10 text-yellow-500 text-[8px] font-black uppercase tracking-tighter border border-yellow-500/20">
                                                        Leader
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-gray-500 dark:text-neutral-500 truncate mt-0.5 font-medium">
                                                {member.Student.Email}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between pt-4 border-t border-gray-200 dark:border-white/5">
                                        <div className="flex flex-col">
                                            <span className="text-[8px] uppercase font-bold text-gray-400 tracking-widest">CGPA</span>
                                            <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">{member.StudentCGPA?.toFixed(2) || 'N/A'}</span>
                                        </div>
                                        <Link 
                                            href={`${role === 'ADMIN' ? '/admin/student' : '/faculty/student'}/${member.StudentId}`}
                                            className="p-2 rounded-xl bg-white dark:bg-neutral-800 text-gray-400 hover:text-indigo-500 transition-colors shadow-sm"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Quick Stats or Meta */}
                    <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-600/30 overflow-hidden relative group">
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
                        <h3 className="text-lg font-black mb-4 flex items-center gap-2">
                             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                             Status Tracking
                        </h3>
                        <div className="space-y-4 relative z-10">
                            <div className="flex justify-between items-center text-indigo-100">
                                <span className="text-xs font-bold uppercase tracking-wider opacity-70">Total Meetings</span>
                                <span className="font-black">{totalMeetings}</span>
                            </div>
                            <div className="flex justify-between items-center text-indigo-100">
                                <span className="text-xs font-bold uppercase tracking-wider opacity-70">Completed</span>
                                <span className="font-black">{completedMeetings}</span>
                            </div>
                            <div className="flex justify-between items-center text-indigo-100">
                                <span className="text-xs font-bold uppercase tracking-wider opacity-70">Overall Attend.</span>
                                <span className="font-black">{overallAttendanceProgress}%</span>
                            </div>
                            <div className="h-2 w-full bg-white/20 rounded-full mt-2 overflow-hidden">
                                <div 
                                    className="h-full bg-white rounded-full transition-all duration-1000" 
                                    style={{ width: `${overallAttendanceProgress}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
