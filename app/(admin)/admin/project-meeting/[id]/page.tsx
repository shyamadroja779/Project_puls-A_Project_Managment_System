import React from 'react';
import { prisma } from '@/lib/prisma';
import EditProjectMeetingForm from '@/components/project-meeting/EditForm';
import { notFound } from 'next/navigation';

export default async function EditProjectMeetingPage({ params }: { params: { id: string } }) {
    const meetingId = parseInt(params.id);

    if (isNaN(meetingId)) return notFound();

    const meeting = await prisma.projectMeeting.findUnique({
        where: { ProjectMeetingId: meetingId },
    });

    if (!meeting) return notFound();

    const projectGroups = await prisma.projectGroup.findMany({
        select: { ProjectGroupId: true, ProjectGroupName: true, ProjectTitle: true }
    });

    const staffMembers = await prisma.staff.findMany({
        where: { isActive: true },
        select: { StaffId: true, StaffName: true }
    });

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Edit <span className="text-indigo-600">Meeting</span></h1>
                    <p className="text-gray-500 dark:text-neutral-400 mt-2">Update details, status, and generate notes for the meeting.</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
                    <EditProjectMeetingForm
                        initialData={meeting}
                        projectGroups={projectGroups}
                        staffMembers={staffMembers}
                    />
                </div>
            </div>
        </div>
    );
}
