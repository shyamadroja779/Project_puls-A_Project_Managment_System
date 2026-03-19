import React from 'react';
import { prisma } from '@/lib/prisma';
import EditProjectGroupForm from '@/components/project-group/EditForm';
import { notFound, redirect } from 'next/navigation';
import { getCurrentUser, isStaffAssignedToGroup } from '@/lib/auth';

export default async function EditProjectGroupPage({ params }: { params: Promise<{ id: string }> }) {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const { id } = await params;
    const groupId = parseInt(id);

    if (isNaN(groupId)) notFound();

    // Authorization check
    const isAssigned = await isStaffAssignedToGroup(user.id, groupId);
    if (!isAssigned) {
        // Option 1: notFound() or Option 2: redirect with message.
        // For consistency with other parts, let's use notFound() if they shouldn't even know it exists or redirect.
        redirect('/faculty/project-group');
    }

    const projectGroup = await prisma.projectGroup.findUnique({
        where: { ProjectGroupId: groupId },
        include: {
            Members: true
        }
    });

    if (!projectGroup) notFound();

    const projectTypes = await prisma.projectType.findMany({
        where: { isActive: true },
        select: { ProjectTypeId: true, Name: true }
    });

    const staffMembers = await prisma.staff.findMany({
        where: { isActive: true },
        select: { StaffId: true, StaffName: true }
    });

    const students = await prisma.student.findMany({
        where: { isActive: true },
        select: { StudentId: true, StudentName: true }
    });

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Edit <span className="text-indigo-600">Project Group</span></h1>
                    <p className="text-gray-500 dark:text-neutral-400 mt-2">Update group information and member roles.</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
                    <EditProjectGroupForm
                        initialData={projectGroup as any}
                        projectTypes={projectTypes}
                        staffMembers={staffMembers}
                        students={students}
                        baseUrl="/faculty/project-group"
                    />
                </div>
            </div>
        </div>
    );
}
