import React from 'react';
import { prisma } from '@/lib/prisma';
import EditProjectGroupForm from '@/components/project-group/EditForm';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function AdminEditProjectGroupPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const groupId = parseInt(id);

    if (isNaN(groupId)) notFound();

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
                <Link
                    href={`/admin/projectgroup/${groupId}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors mb-6 group"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 transition-transform group-hover:-translate-x-1"><path d="m15 18-6-6 6-6"/></svg>
                    Back to Details
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Edit <span className="text-indigo-600">Project Group</span> <span className="text-xs uppercase bg-indigo-500/10 text-indigo-500 px-2 py-1 rounded ml-2">Admin</span></h1>
                    <p className="text-gray-500 dark:text-neutral-400 mt-2">Administrative management of group details and members.</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
                    <EditProjectGroupForm
                        initialData={projectGroup as any}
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
