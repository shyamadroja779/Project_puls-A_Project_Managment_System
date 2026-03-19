import React from 'react';
import { prisma } from '@/lib/prisma';
import CreateProjectGroupForm from '@/components/project-group/CreateForm';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function CreateProjectGroupPage() {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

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
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Create New <span className="text-indigo-600">Project Group</span></h1>
                    <p className="text-gray-500 dark:text-neutral-400 mt-2">Set up a new group, assign members, and define project scope.</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
                    <CreateProjectGroupForm
                        projectTypes={projectTypes}
                        staffMembers={staffMembers}
                        students={students}
                    />
                </div>
            </div>
        </div>
    );
}
