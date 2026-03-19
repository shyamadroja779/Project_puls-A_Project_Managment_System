import React from 'react'
import { prisma } from '@/lib/prisma'
import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import DeleteStudentButton from './DeleteStudentButton'
import { getCurrentUser, canManageStudent } from '@/lib/auth'

// --- Icons ---
function IconArrowLeft({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 19-7-7 7-7M5 12h14" /></svg>;
}

function IconMessage({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
}

function IconEdit({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>;
}

function IconMail({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>;
}

function IconPhone({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
}

function IconBriefcase({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="7" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>;
}

function IconCalendar({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
}

export default async function FacultyStudentDetails({ params }: { params: Promise<{ id: string }> }) {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const { id } = await params;
    const studentId = parseInt(id);

    if (isNaN(studentId)) return notFound();

    // Authorization check
    const allowed = await canManageStudent(user, studentId);
    if (!allowed) {
        redirect('/faculty/student');
    }

    const student = await prisma.student.findUnique({
        where: {
            StudentId: studentId
        }
    });

    if (!student) {
        return notFound();
    }

    const countproject = await prisma.projectGroup.count({
        where: {
            Members: {
                some: {
                    StudentId: studentId
                }
            }
        }
    })

    const totalMeetings = await prisma.projectMeetingAttendance.count({
        where: { StudentId: studentId }
    })

    const presentMeetings = await prisma.projectMeetingAttendance.count({
        where: { 
            StudentId: studentId,
            IsPresent: true
        }
    })

    const attendanceRate = totalMeetings > 0 
        ? Math.round((presentMeetings / totalMeetings) * 100) 
        : 0;

    const gpaData = await prisma.projectGroupMember.findFirst({
        where: { StudentId: studentId },
        select: { StudentCGPA: true }
    });
    const studentGPA = gpaData?.StudentCGPA || 0.0;

    const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${student.StudentName}`;

    return (
        <div className="min-h-full bg-transparent p-4 md:p-8 font-sans selection:bg-indigo-500/30">
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* Header Actions */}
                <div className="flex items-center justify-between">
                    <Link
                        href="/faculty/student"
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-neutral-900/40 hover:bg-gray-50 dark:hover:bg-neutral-800/60 border border-gray-200 dark:border-white/10 transition-all text-sm font-medium group text-gray-700 dark:text-neutral-300 shadow-sm"
                    >
                        <IconArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                        Back to Students
                    </Link>

                    <div className="flex items-center gap-3">
                        <button
                            className="p-3 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 rounded-full transition-all group shadow-sm"
                            title="Send Message"
                        >
                            <IconMessage className="group-hover:scale-110 transition-transform w-5 h-5" />
                        </button>
                        <Link
                            href={`/faculty/student/${student.StudentId}/edit`}
                            className="p-3 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 rounded-full transition-all group shadow-sm"
                            title="Edit Student"
                        >
                            <IconEdit className="group-hover:scale-110 transition-transform w-5 h-5" />
                        </Link>
                        <DeleteStudentButton studentId={student.StudentId} studentName={student.StudentName} isActive={student.isActive} />
                    </div>
                </div>

                {/* Profile Hero section */}
                <div className="relative overflow-hidden rounded-[2.5rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-neutral-900/40 backdrop-blur-2xl shadow-xl dark:shadow-2xl">
                    {/* Decorative backgrounds */}
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/5 dark:from-indigo-500/10 to-transparent pointer-events-none" />
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/20 blur-[120px] pointer-events-none rounded-full" />
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/20 blur-[120px] pointer-events-none rounded-full" />

                    <div className="relative p-8 md:p-14 flex flex-col md:flex-row items-center gap-10 md:gap-16 text-center md:text-left">
                        {/* Avatar with glow effect */}
                        <div className="relative group">
                            <div className="absolute inset-0 bg-indigo-500 rounded-full blur-3xl opacity-10 dark:opacity-20 group-hover:opacity-20 dark:group-hover:opacity-40 transition-opacity duration-500" />
                            <div className={`relative w-44 h-44 md:w-56 md:h-56 rounded-full border-8 border-gray-50 dark:border-white/5 overflow-hidden bg-gray-100 dark:bg-neutral-800 shadow-2xl transition-transform duration-500 group-hover:scale-105 ${!student.isActive ? 'grayscale opacity-50' : ''}`}>
                                <img
                                    src={avatarUrl}
                                    alt={student.StudentName}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className={`absolute bottom-4 right-4 w-8 h-8 rounded-full border-4 border-white dark:border-neutral-900 shadow-lg ${student.isActive ? 'bg-green-500' : 'bg-red-500'}`} />
                        </div>

                        <div className="flex-1 space-y-6">
                            <div className="space-y-2">
                                <div className="inline-flex px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
                                    Student Profile
                                </div>
                                <h1 className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 dark:text-white leading-none">
                                    {student.StudentName}
                                </h1>
                            </div>

                            <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                <a href={`mailto:${student.Email}`} className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/5 transition-colors group">
                                    <IconMail className="text-indigo-600 dark:text-indigo-400 w-5 h-5 group-hover:scale-110 transition-transform" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-neutral-300 opacity-80">{student.Email}</span>
                                </a>
                                <a href={`tel:${student.Phone}`} className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/5 transition-colors group">
                                    <IconPhone className="text-indigo-600 dark:text-indigo-400 w-5 h-5 group-hover:scale-110 transition-transform" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-neutral-300 opacity-80">{student.Phone}</span>
                                </a>
                            </div>

                            {student.Description && (
                                <div className="relative">
                                    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-indigo-500/30 rounded-full" />
                                    <p className="text-xl text-gray-600 dark:text-neutral-400 max-w-2xl leading-relaxed italic font-medium pl-2">
                                        "{student.Description}"
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Information Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Primary Info Card */}
                        <div className="rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-neutral-900/30 backdrop-blur-md p-10 relative overflow-hidden group shadow-sm">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <IconBriefcase className="w-32 h-32" />
                            </div>

                            <h3 className="text-2xl font-black mb-10 flex items-center gap-3 text-gray-900 dark:text-white">
                                <span className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full" />
                                Academic Profile
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-2">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-neutral-500 font-black">Student Identifier</p>
                                    <p className="text-2xl font-mono text-indigo-600 dark:text-white bg-indigo-50 dark:bg-white/5 w-fit px-4 py-1 rounded-lg">#ST-{student.StudentId.toString().padStart(4, '0')}</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-neutral-500 font-black">Enrollment Date</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                                            <IconCalendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                                        </div>
                                        <p className="text-xl font-bold text-gray-800 dark:text-neutral-200">
                                            {new Date(student.CreatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-neutral-500 font-black">Primary Contact</p>
                                    <p className="text-xl font-bold text-gray-700 dark:text-neutral-300">{student.Email}</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-neutral-500 font-black">Enrollment Status</p>
                                    <div className="flex items-center gap-3">
                                        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-bold ${student.isActive
                                            ? 'bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400'
                                            : 'bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400'
                                            }`}>
                                            <div className={`w-2 h-2 rounded-full ${student.isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                                            {student.isActive ? 'Active' : 'Inactive'}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Biography / Statement */}
                        <div className="rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-neutral-900/30 backdrop-blur-md p-10 shadow-sm">
                            <h3 className="text-2xl font-black mb-6 flex items-center gap-3 text-gray-900 dark:text-white">
                                <span className="w-2 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
                                Faculty Notes
                            </h3>
                            <p className="text-lg text-gray-600 dark:text-neutral-400 leading-relaxed font-medium">
                                {student.Description || "No additional information has been provided for this student. As a faculty member, you can track their academic performance and attendance metrics in the sections below."}
                            </p>
                        </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="space-y-8">
                        {/* Fast Stats Card */}
                        <div className="rounded-[2.5rem] p-[1px] bg-gradient-to-br from-indigo-500/40 via-purple-500/40 to-pink-500/40 shadow-2xl shadow-indigo-500/10">
                            <div className="rounded-[2.5rem] bg-white dark:bg-neutral-950/90 backdrop-blur-xl p-10 h-full flex flex-col items-center text-center">
                                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-indigo-600/30 mb-6">
                                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <p className="text-sm font-black uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400 mb-2">Projects</p>
                                <h4 className="text-6xl font-black text-gray-900 dark:text-white leading-none mb-1">{countproject}</h4>
                                <p className="text-gray-500 dark:text-neutral-500 font-bold">Assigned Tasks</p>
                            </div>
                        </div>

                        {/* Performance Benchmarks */}
                        <div className="rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-neutral-900/30 backdrop-blur-md p-10 shadow-sm">
                            <h4 className="text-xl font-black mb-8 tracking-tight text-gray-900 dark:text-white">Academic Benchmarks</h4>
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-black uppercase tracking-widest text-gray-500 dark:text-neutral-500">Attendance</span>
                                        <span className="text-sm font-black text-green-600 dark:text-green-400">{attendanceRate}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-white/5 h-2 rounded-full overflow-hidden p-[1px]">
                                        <div 
                                            className="bg-gradient-to-r from-green-600 to-emerald-400 h-full rounded-full shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all duration-1000" 
                                            style={{ width: `${attendanceRate}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-black uppercase tracking-widest text-gray-500 dark:text-neutral-500">Assignments</span>
                                        <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">0.0%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-white/5 h-2 rounded-full overflow-hidden p-[1px]">
                                        <div 
                                            className="bg-gradient-to-r from-indigo-600 to-purple-400 h-full rounded-full transition-all duration-1000" 
                                            style={{ width: '0%' }}
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 flex items-center gap-4">
                                    <div className="flex-1 bg-gray-50 dark:bg-white/5 rounded-2xl p-4 text-center">
                                        <p className="text-[10px] font-black uppercase text-gray-500 dark:text-neutral-500 mb-1">Rank</p>
                                        <p className="text-xl font-black text-gray-900 dark:text-white">--</p>
                                    </div>
                                    <div className="flex-1 bg-gray-50 dark:bg-white/5 rounded-2xl p-4 text-center">
                                        <p className="text-[10px] font-black uppercase text-gray-500 dark:text-neutral-500 mb-1">CGPA</p>
                                        <p className="text-xl font-black text-gray-900 dark:text-white">{studentGPA || '0.0'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}