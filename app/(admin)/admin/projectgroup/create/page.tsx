import React from 'react';
import { prisma } from '@/lib/prisma';
import CreateProjectGroupForm from '@/components/project-group/CreateForm';

export default async function AdminCreateProjectGroupPage() {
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
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Create <span className="text-indigo-600">Project Group</span> <span className="text-xs uppercase bg-indigo-500/10 text-indigo-500 px-2 py-1 rounded ml-2">Admin</span></h1>
                    <p className="text-gray-500 dark:text-neutral-400 mt-2">Administrative setup for new student project groups.</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
                    <CreateProjectGroupForm
                        projectTypes={projectTypes}
                        staffMembers={staffMembers}
                        students={students}
                        baseUrl="/admin/projectgroup"
                    />
                </div>
            </div>
        </div>
    );
}
