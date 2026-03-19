import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

// GET: Fetch all project groups with their members and project type (filtered for faculty)
export async function GET() {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const projectGroups = await prisma.projectGroup.findMany({
            where: user.role === 'FACULTY' ? {
                OR: [
                    { GuideStaffId: user.id },
                    { ConvenerStaffId: user.id },
                    { ExpertStaffId: user.id }
                ]
            } : {},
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
            },
            orderBy: { Created: 'desc' }
        });

        return NextResponse.json(projectGroups);
    } catch (error) {
        console.error("Error fetching project groups:", error);
        return NextResponse.json({ message: "Failed to fetch project groups" }, { status: 500 });
    }
}

// POST: Create a new project group
export async function POST(req: Request) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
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
            Description,
            Members
        } = body;

        // Basic validation
        if (!ProjectGroupName || !ProjectTypeId || !ProjectTitle || !ProjectArea) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        const projectGroup = await prisma.projectGroup.create({
            data: {
                ProjectGroupName,
                ProjectTypeId: parseInt(ProjectTypeId),
                ProjectTitle,
                ProjectArea,
                ProjectDescription,
                GuideStaffName,
                GuideStaffId: GuideStaffId ? parseInt(GuideStaffId) : (user.role === 'FACULTY' ? user.id : null),
                ConvenerStaffId: ConvenerStaffId ? parseInt(ConvenerStaffId) : null,
                ExpertStaffId: ExpertStaffId ? parseInt(ExpertStaffId) : null,
                Description,
                Members: Members && Members.length > 0 ? {
                    create: Members.map((member: any) => ({
                        StudentId: parseInt(member.StudentId),
                        IsGroupLeader: member.IsGroupLeader || false,
                        StudentCGPA: member.StudentCGPA ? parseFloat(member.StudentCGPA) : null,
                        Description: member.Description || ""
                    }))
                } : undefined
            },
            include: {
                Members: true
            }
        });

        return NextResponse.json({ message: "Project group created successfully", projectGroup }, { status: 201 });
    } catch (error) {
        console.error("Error creating project group:", error);
        return NextResponse.json({ message: "Failed to create project group" }, { status: 500 });
    }
}
