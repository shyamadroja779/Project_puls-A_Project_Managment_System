import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST: Save/Update attendance for a project meeting
export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const meetingId = parseInt(id);

        if (isNaN(meetingId)) {
            return NextResponse.json({ message: "Invalid Meeting ID" }, { status: 400 });
        }

        // Check if meeting is already completed
        const meeting = await prisma.projectMeeting.findUnique({
            where: { ProjectMeetingId: meetingId },
            select: { MeetingStatus: true }
        });

        if (!meeting) {
            return NextResponse.json({ message: "Meeting not found" }, { status: 404 });
        }

        if (meeting.MeetingStatus === 'Completed') {
            return NextResponse.json({ message: "Cannot edit attendance for a completed meeting" }, { status: 403 });
        }

        const body = await req.json();
        const { attendances } = body; // Expecting array of { StudentId, IsPresent, AttendanceRemarks }

        if (!Array.isArray(attendances)) {
            return NextResponse.json({ message: "Invalid attendance data" }, { status: 400 });
        }

        // Use a transaction to ensure all or nothing
        await prisma.$transaction(
            attendances.map((att: any) => 
                prisma.projectMeetingAttendance.upsert({
                    where: {
                        ProjectMeetingId_StudentId: {
                            ProjectMeetingId: meetingId,
                            StudentId: parseInt(att.StudentId)
                        }
                    },
                    update: {
                        IsPresent: att.IsPresent,
                        AttendanceRemarks: att.AttendanceRemarks,
                        Modified: new Date()
                    },
                    create: {
                        ProjectMeetingId: meetingId,
                        StudentId: parseInt(att.StudentId),
                        IsPresent: att.IsPresent,
                        AttendanceRemarks: att.AttendanceRemarks
                    }
                })
            )
        );

        return NextResponse.json({ message: "Attendance saved successfully" });
    } catch (error) {
        console.error("Error saving attendance:", error);
        return NextResponse.json({ message: "Failed to save attendance" }, { status: 500 });
    }
}
