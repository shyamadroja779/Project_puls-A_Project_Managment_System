import React from 'react';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import ProjectGroupDetails from '@/components/project-group/Details';
import Link from 'next/link';

export default async function AdminProjectGroupDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const groupId = parseInt(id);

    if (isNaN(groupId)) notFound();

    const projectGroup = await prisma.projectGroup.findUnique({
        where: { ProjectGroupId: groupId },
        include: {
            ProjectType: true,
            ConvenerStaff: { select: { StaffName: true } },
            ExpertStaff: { select: { StaffName: true } },
            Members: {
                include: {
                    Student: {
                        select: {
                            StudentName: true,
                            Email: true
                        }
                    }
                },
                orderBy: { IsGroupLeader: 'desc' }
            },
            Meetings: {
                include: {
                    Attendances: {
                        include: {
                            Student: { select: { StudentName: true } }
                        }
                    },
                    GuideStaff: { select: { StaffName: true } }
                },
                orderBy: { MeetingDateTime: 'desc' }
            },
            Resources: true,
            Suggestions: {
                include: {
                    Staff: { select: { StaffName: true } }
                }
            }
        }
    });

    if (!projectGroup) notFound();

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <Link
                    href="/admin/projectgroup"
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
                    Back to Groups
                </Link>

                <ProjectGroupDetails
                    group={projectGroup as any}
                    baseUrl="/admin/projectgroup"
                    role="ADMIN"
                />
            </div>
        </div>
    );
}
