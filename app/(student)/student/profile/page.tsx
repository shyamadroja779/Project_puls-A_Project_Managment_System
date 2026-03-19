import React from 'react';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function StudentProfilePage() {
    const user = await getCurrentUser();
    if (!user || user.role !== 'STUDENT') redirect('/login');

    const student = await prisma.student.findUnique({
        where: { StudentId: user.id },
        include: {
            GroupMemberships: {
                include: {
                    ProjectGroup: {
                        include: {
                            ProjectType: true,
                            GuideStaff: true
                        }
                    }
                }
            }
        }
    });

    if (!student) redirect('/login');

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-10">
                
                {/* Profile Header Card */}
                <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group">
                    <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl group-hover:bg-indigo-600/20 transition-all duration-700" />
                    
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        {/* Avatar */}
                        <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-5xl font-black shadow-2xl shadow-indigo-500/30">
                            {student.StudentName.charAt(0)}
                        </div>
                        
                        <div className="text-center md:text-left flex-1">
                            <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-2">
                                {student.StudentName}
                            </h1>
                            <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                <span className="px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-500/20">
                                    Student
                                </span>
                                <span className="px-4 py-1.5 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-black uppercase tracking-widest border border-green-100 dark:border-green-500/20">
                                    Active Account
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="md:col-span-1 space-y-8">
                        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Contact Information</h2>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-[10px] uppercase font-black text-indigo-500 mb-1">Email Address</p>
                                    <p className="text-sm font-bold text-gray-800 dark:text-gray-200 truncate">{student.Email}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black text-indigo-500 mb-1">Phone Number</p>
                                    <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{student.Phone}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black text-indigo-500 mb-1">Joined On</p>
                                    <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                                        {new Date(student.CreatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* About & Projects */}
                    <div className="md:col-span-2 space-y-8">
                        {/* About Section */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">About Me</h2>
                            <p className="text-gray-600 dark:text-neutral-400 leading-relaxed text-sm">
                                {student.Description || "No bio information provided. You can update your description in the profile settings."}
                            </p>
                        </div>

                        {/* Project Memberships */}
                        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8 shadow-sm">
                            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Current Projects</h2>
                            <div className="space-y-4">
                                {student.GroupMemberships.length > 0 ? student.GroupMemberships.map((membership) => (
                                    <Link 
                                        key={membership.ProjectGroupId} 
                                        href={`/student/project?id=${membership.ProjectGroupId}`}
                                        className="block p-6 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-indigo-500/30 transition-all group"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <h3 className="text-lg font-black text-gray-900 dark:text-white leading-tight group-hover:text-indigo-600 transition-colors">
                                                {membership.ProjectGroup.ProjectTitle}
                                            </h3>
                                            <span className="px-3 py-1 rounded-lg bg-white dark:bg-neutral-800 text-[10px] font-black uppercase tracking-widest border border-gray-200 dark:border-white/10 shadow-sm">
                                                {membership.ProjectGroup.ProjectType.Name}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                            Guide: {membership.ProjectGroup.GuideStaff?.StaffName || "Unassigned"}
                                        </div>
                                    </Link>
                                )) : (
                                    <div className="text-center py-8 bg-gray-50 dark:bg-white/5 rounded-3xl border border-dashed border-gray-200 dark:border-white/10">
                                        <p className="text-sm text-gray-400 italic">No project assignments found.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="flex justify-center pt-8">
                    <Link 
                        href="/student/dashboard" 
                        className="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95"
                    >
                        Return to Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}
