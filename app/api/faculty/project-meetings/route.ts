import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, isStaffAssignedToGroup } from "@/lib/auth";

// GET: Fetch all project meetings (filtered for faculty)
export async function GET() {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const meetings = await prisma.projectMeeting.findMany({
            where: user.role === 'FACULTY' ? {
                OR: [
                    { ProjectGroup: { GuideStaffId: user.id } },
                    { ProjectGroup: { ConvenerStaffId: user.id } },
                    { ProjectGroup: { ExpertStaffId: user.id } }
                ]
            } : {},
            include: {
                ProjectGroup: {
                    select: { ProjectGroupName: true, ProjectTitle: true }
                },
                GuideStaff: {
                    select: { StaffName: true }
                },
                Attendances: true
            },
            orderBy: { MeetingDateTime: 'desc' }
        });

        return NextResponse.json(meetings);
    } catch (error) {
        console.error("Error fetching project meetings:", error);
        return NextResponse.json({ message: "Failed to fetch project meetings" }, { status: 500 });
    }
}

// POST: Create a new project meeting
export async function POST(req: Request) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const {
            ProjectGroupId,
            GuideStaffId,
            MeetingDateTime,
            MeetingPurpose,
            MeetingLocation,
            MeetingNotes,
            MeetingStatus,
            MeetingStatusDescription,
            Description
        } = body;

        // Validation
        if (!ProjectGroupId || !GuideStaffId || !MeetingDateTime || !MeetingPurpose) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        // Authorization check for Faculty
        if (user.role === 'FACULTY') {
            const isAssigned = await isStaffAssignedToGroup(user.id, parseInt(ProjectGroupId));
            if (!isAssigned) {
                return NextResponse.json({ message: "Forbidden: You are not assigned to this project group" }, { status: 403 });
            }
        }

        const projectMeeting = await prisma.projectMeeting.create({
            data: {
                ProjectGroupId: parseInt(ProjectGroupId),
                GuideStaffId: parseInt(GuideStaffId),
                MeetingDateTime: new Date(MeetingDateTime),
                MeetingPurpose,
                MeetingLocation,
                MeetingNotes,
                MeetingStatus: MeetingStatus || 'Scheduled',
                MeetingStatusDescription,
                Description
            }
        });

        return NextResponse.json({ message: "Meeting scheduled successfully", projectMeeting }, { status: 201 });
    } catch (error) {
        console.error("Error creating project meeting:", error);
        return NextResponse.json({ message: "Failed to schedule meeting" }, { status: 500 });
    }
}
