import React from 'react';
import { prisma } from '@/lib/prisma';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import AttendanceForm from './AttendanceForm';
import { getCurrentUser, isStaffAssignedToGroup } from '@/lib/auth';

export default async function MeetingAttendancePage({ params }: { params: Promise<{ id: string }> }) {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const { id } = await params;
    const meetingId = parseInt(id);

    if (isNaN(meetingId)) notFound();

    const meeting = await prisma.projectMeeting.findUnique({
        where: { ProjectMeetingId: meetingId },
        include: {
            ProjectGroup: {
                include: {
                    Members: {
                        include: {
                            Student: {
                                select: {
                                    StudentId: true,
                                    StudentName: true,
                                    Email: true
                                }
                            }
                        }
                    }
                }
            },
            Attendances: true
        }
    });

    if (!meeting) notFound();

    // Authorization check
    const isAssigned = await isStaffAssignedToGroup(user.id, meeting.ProjectGroupId);
    if (!isAssigned) {
        redirect('/faculty/project-meeting');
    }

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <Link
                    href={`/faculty/project-meeting/${meetingId}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors mb-6 group"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 transition-transform group-hover:-translate-x-1"
                    >
                        <path d="m15 18-6-6 6-6" />
                    </svg>
                    Back to Meeting Details
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                        Mark <span className="text-indigo-600">Attendance</span>
                    </h1>
                    <div className="mt-2 flex items-center gap-2 text-gray-500 dark:text-neutral-400">
                        <span className="font-bold">{meeting.ProjectGroup.ProjectGroupName}</span>
                        <span>•</span>
                        <span>{new Date(meeting.MeetingDateTime).toLocaleDateString()}</span>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2.5rem] p-8 shadow-xl">
                    <AttendanceForm
                        meetingId={meetingId}
                        isCompleted={meeting.MeetingStatus === 'Completed'}
                        students={meeting.ProjectGroup.Members.map(m => ({
                            StudentId: m.Student.StudentId,
                            StudentName: m.Student.StudentName,
                            Email: m.Student.Email
                        }))}
                        initialAttendance={meeting.Attendances}
                    />
                </div>
            </div>
        </div>
    );
}
