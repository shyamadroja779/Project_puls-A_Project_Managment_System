import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, isStaffAssignedToGroup } from "@/lib/auth";

// GET: Fetch a specific project meeting
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const meetingId = parseInt(id);

        if (isNaN(meetingId)) {
            return NextResponse.json({ message: "Invalid Meeting ID" }, { status: 400 });
        }

        const meeting = await prisma.projectMeeting.findUnique({
            where: { ProjectMeetingId: meetingId },
            include: {
                ProjectGroup: true,
                GuideStaff: true,
                Attendances: {
                    include: {
                        Student: {
                            select: { StudentName: true, Email: true }
                        }
                    }
                }
            }
        });

        if (!meeting) {
            return NextResponse.json({ message: "Meeting not found" }, { status: 404 });
        }

        // Authorization check for Faculty
        if (user.role === 'FACULTY') {
            const isAssigned = await isStaffAssignedToGroup(user.id, meeting.ProjectGroupId);
            if (!isAssigned) {
                return NextResponse.json({ message: "Forbidden: You are not assigned to this project group" }, { status: 403 });
            }
        }

        return NextResponse.json(meeting);
    } catch (error) {
        console.error("Error fetching project meeting:", error);
        return NextResponse.json({ message: "Failed to fetch project meeting" }, { status: 500 });
    }
}

// PUT: Update a project meeting
export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const meetingId = parseInt(id);

        if (isNaN(meetingId)) {
            return NextResponse.json({ message: "Invalid Meeting ID" }, { status: 400 });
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
            MeetingStatusDatetime,
            Description
        } = body;

        // Basic validation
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

        const updatedMeeting = await prisma.projectMeeting.update({
            where: { ProjectMeetingId: meetingId },
            data: {
                ProjectGroupId: parseInt(ProjectGroupId),
                GuideStaffId: parseInt(GuideStaffId),
                MeetingDateTime: new Date(MeetingDateTime),
                MeetingPurpose,
                MeetingLocation,
                MeetingNotes,
                MeetingStatus,
                MeetingStatusDescription,
                MeetingStatusDatetime: MeetingStatusDatetime ? new Date(MeetingStatusDatetime) : null,
                Description
            }
        });

        return NextResponse.json({ message: "Meeting updated successfully", updatedMeeting });
    } catch (error) {
        console.error("Error updating project meeting:", error);
        return NextResponse.json({ message: "Failed to update meeting" }, { status: 500 });
    }
}

// DELETE: Remove a project meeting
export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const meetingId = parseInt(id);

        if (isNaN(meetingId)) {
            return NextResponse.json({ message: "Invalid Meeting ID" }, { status: 400 });
        }

        const meeting = await prisma.projectMeeting.findUnique({
            where: { ProjectMeetingId: meetingId }
        });

        if (!meeting) {
            return NextResponse.json({ message: "Meeting not found" }, { status: 404 });
        }

        // Authorization check for Faculty
        if (user.role === 'FACULTY') {
            const isAssigned = await isStaffAssignedToGroup(user.id, meeting.ProjectGroupId);
            if (!isAssigned) {
                return NextResponse.json({ message: "Forbidden: You are not assigned to this project group" }, { status: 403 });
            }
        }

        await prisma.projectMeetingAttendance.deleteMany({
            where: { ProjectMeetingId: meetingId }
        });

        await prisma.projectMeeting.delete({
            where: { ProjectMeetingId: meetingId }
        });

        return NextResponse.json({ message: "Meeting deleted successfully" });
    } catch (error) {
        console.error("Error deleting project meeting:", error);
        return NextResponse.json({ message: "Failed to delete meeting" }, { status: 500 });
    }
}
