import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, isStaffAssignedToGroup } from "@/lib/auth";

// GET: Fetch a single project group by ID
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const groupId = parseInt(id);

        if (isNaN(groupId)) {
            return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
        }

        // Authorization check for Faculty
        if (user.role === 'FACULTY') {
            const isAssigned = await isStaffAssignedToGroup(user.id, groupId);
            if (!isAssigned) {
                return NextResponse.json({ message: "You are not assigned to this project group" }, { status: 403 });
            }
        }

        const projectGroup = await prisma.projectGroup.findUnique({
            where: { ProjectGroupId: groupId },
            include: {
                ProjectType: true,
                ConvenerStaff: {
                    select: { StaffId: true, StaffName: true, Email: true }
                },
                ExpertStaff: {
                    select: { StaffId: true, StaffName: true, Email: true }
                },
                Members: {
                    include: {
                        Student: {
                            select: { StudentId: true, StudentName: true, Email: true }
                        }
                    }
                }
            }
        });

        if (!projectGroup) {
            return NextResponse.json({ message: "Project group not found" }, { status: 404 });
        }

        return NextResponse.json(projectGroup);
    } catch (error) {
        console.error("Error fetching project group:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

// PATCH: Update a project group and its members
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const groupId = parseInt(id);
        const body = await req.json();

        if (isNaN(groupId)) {
            return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
        }

        // Authorization check for Faculty
        if (user.role === 'FACULTY') {
            const isAssigned = await isStaffAssignedToGroup(user.id, groupId);
            if (!isAssigned) {
                return NextResponse.json({ message: "Forbidden: You are not assigned to manage this group" }, { status: 403 });
            }
        }

        const {
            ProjectGroupName,
            ProjectTypeId,
            ProjectTitle,
            ProjectArea,
            ProjectDescription,
            GuideStaffName,
            GuideStaffId,
            ConvenerStaffId,
            ExpertStaffId,
            Status,
            Description,
            Members
        } = body;

        const updatedGroup = await prisma.$transaction(async (tx) => {
            const group = await tx.projectGroup.update({
                where: { ProjectGroupId: groupId },
                data: {
                    ProjectGroupName,
                    ProjectTypeId: ProjectTypeId ? parseInt(ProjectTypeId) : undefined,
                    ProjectTitle,
                    ProjectArea,
                    ProjectDescription,
                    GuideStaffName,
                    GuideStaffId: GuideStaffId ? parseInt(GuideStaffId) : undefined,
                    ConvenerStaffId: ConvenerStaffId ? parseInt(ConvenerStaffId) : undefined,
                    ExpertStaffId: ExpertStaffId ? parseInt(ExpertStaffId) : undefined,
                    Status,
                    Description,
                }
            });

            if (Members) {
                await tx.projectGroupMember.deleteMany({
                    where: { ProjectGroupId: groupId }
                });

                await tx.projectGroupMember.createMany({
                    data: Members.map((member: any) => ({
                        ProjectGroupId: groupId,
                        StudentId: parseInt(member.StudentId),
                        IsGroupLeader: member.IsGroupLeader || false,
                        StudentCGPA: member.StudentCGPA ? parseFloat(member.StudentCGPA) : null,
                        Description: member.Description || ""
                    }))
                });
            }

            return group;
        });

        return NextResponse.json({ message: "Project group updated successfully", updatedGroup });
    } catch (error) {
        console.error("Error updating project group:", error);
        return NextResponse.json({ message: "Failed to update project group" }, { status: 500 });
    }
}

// DELETE: Delete a project group
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const groupId = parseInt(id);

        if (isNaN(groupId)) {
            return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
        }

        // Authorization check for Faculty
        if (user.role === 'FACULTY') {
            const isAssigned = await isStaffAssignedToGroup(user.id, groupId);
            if (!isAssigned) {
                return NextResponse.json({ message: "Forbidden: You are not assigned to delete this group" }, { status: 403 });
            }
        }

        await prisma.projectGroupMember.deleteMany({
            where: { ProjectGroupId: groupId }
        });

        await prisma.projectGroup.delete({
            where: { ProjectGroupId: groupId }
        });

        return NextResponse.json({ message: "Project group deleted successfully" });
    } catch (error) {
        console.error("Error deleting project group:", error);
        return NextResponse.json({ message: "Failed to delete project group" }, { status: 500 });
    }
}
