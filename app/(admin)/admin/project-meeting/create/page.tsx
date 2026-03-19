
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import CreateProjectMeetingForm from '@/components/project-meeting/CreateForm';

export default async function CreateProjectMeetingPage() {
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
                <Link
                    href="/admin/project-meeting"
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
                    Back to Meetings
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Schedule <span className="text-indigo-600">Meeting</span></h1>
                    <p className="text-gray-500 dark:text-neutral-400 mt-2">Set up a new meeting between a project group and their guide.</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
                    <CreateProjectMeetingForm
                        projectGroups={projectGroups}
                        staffMembers={staffMembers}
                    />
                </div>
            </div>
        </div>
    );
}
