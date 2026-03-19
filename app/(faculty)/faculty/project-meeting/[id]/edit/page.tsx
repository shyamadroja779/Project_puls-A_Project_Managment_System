import React from 'react';
import { prisma } from '@/lib/prisma';
import EditProjectMeetingForm from '@/components/project-meeting/EditForm';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser, isStaffAssignedToGroup } from '@/lib/auth';

export default async function EditProjectMeetingPage({ params }: { params: Promise<{ id: string }> }) {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const { id } = await params;
    const meetingId = parseInt(id);

    if (isNaN(meetingId)) return notFound();

    const meeting = await prisma.projectMeeting.findUnique({
        where: { ProjectMeetingId: meetingId },
    });

    if (!meeting) return notFound();

    // Authorization check
    const isAssigned = await isStaffAssignedToGroup(user.id, meeting.ProjectGroupId);
    if (!isAssigned) {
        redirect('/faculty/project-meeting');
    }

    const projectGroups = await prisma.projectGroup.findMany({
        where: {
            OR: [
                { GuideStaffId: user.id },
                { ConvenerStaffId: user.id },
                { ExpertStaffId: user.id }
            ]
        },
        select: { ProjectGroupId: true, ProjectGroupName: true, ProjectTitle: true }
    });

    const staffMembers = await prisma.staff.findMany({
        where: { isActive: true },
        select: { StaffId: true, StaffName: true }
    });

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <Link
                    href={`/faculty/project-meeting/${meetingId}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors mb-6 group"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 transition-transform group-hover:-translate-x-1"><path d="m15 18-6-6 6-6"/></svg>
                    Back to Details
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Edit <span className="text-indigo-600">Meeting</span></h1>
                    <p className="text-gray-500 dark:text-neutral-400 mt-2">Update meeting logistics, status, and outcomes.</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
                    <EditProjectMeetingForm
                        initialData={meeting}
                        projectGroups={projectGroups}
                        staffMembers={staffMembers}
                        baseUrl="/faculty/project-meeting"
                    />
                </div>
            </div>
        </div>
    );
}
