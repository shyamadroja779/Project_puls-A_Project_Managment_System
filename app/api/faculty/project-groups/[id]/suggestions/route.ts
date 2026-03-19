import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, isStaffAssignedToGroup } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || user.role !== 'FACULTY') {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const groupId = parseInt(id);
        const { Content } = await req.json();

        if (isNaN(groupId)) return NextResponse.json({ message: "Invalid ID" }, { status: 400 });

        // Authorization check for Faculty
        const isAssigned = await isStaffAssignedToGroup(user.id, groupId);
        if (!isAssigned) {
            return NextResponse.json({ message: "Forbidden: You are not assigned to this project group" }, { status: 403 });
        }

        const suggestion = await prisma.projectSuggestion.create({
            data: {
                ProjectGroupId: groupId,
                StaffId: user.id,
                Content
            },
            include: {
                Staff: { select: { StaffName: true } }
            }
        });

        return NextResponse.json(suggestion);
    } catch (error) {
        console.error("Error creating suggestion:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN' && user.role !== 'STUDENT')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const groupId = parseInt(id);

        if (isNaN(groupId)) return NextResponse.json({ message: "Invalid ID" }, { status: 400 });

        // Authorization check for Faculty
        if (user.role === 'FACULTY') {
            const isAssigned = await isStaffAssignedToGroup(user.id, groupId);
            if (!isAssigned) {
                return NextResponse.json({ message: "Forbidden: You are not assigned to this project group" }, { status: 403 });
            }
        }

        const suggestions = await prisma.projectSuggestion.findMany({
            where: { ProjectGroupId: groupId },
            include: {
                Staff: { select: { StaffName: true } }
            },
            orderBy: { CreatedAt: 'desc' }
        });

        return NextResponse.json(suggestions);
    } catch (error) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
