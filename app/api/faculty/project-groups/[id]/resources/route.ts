import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, isStaffAssignedToGroup } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'FACULTY' && user.role !== 'ADMIN')) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const groupId = parseInt(id);
        const { Title, Link, Type } = await req.json();

        if (isNaN(groupId)) return NextResponse.json({ message: "Invalid ID" }, { status: 400 });

        // Authorization check for Faculty
        if (user.role === 'FACULTY') {
            const isAssigned = await isStaffAssignedToGroup(user.id, groupId);
            if (!isAssigned) {
                return NextResponse.json({ message: "Forbidden: You are not assigned to this project group" }, { status: 403 });
            }
        }

        const resource = await prisma.projectResource.create({
            data: {
                ProjectGroupId: groupId,
                Title,
                Link,
                Type
            }
        });

        return NextResponse.json(resource);
    } catch (error) {
        console.error("Error creating resource:", error);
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

        // Additional checks could be added here for students to ensure they are in the group, 
        // but given the request focus on faculty/management:
        if (user.role === 'FACULTY') {
             const isAssigned = await isStaffAssignedToGroup(user.id, groupId);
             if (!isAssigned) {
                 return NextResponse.json({ message: "Forbidden: You are not assigned to this project group" }, { status: 403 });
             }
        }

        const resources = await prisma.projectResource.findMany({
            where: { ProjectGroupId: groupId },
            orderBy: { CreatedAt: 'desc' }
        });

        return NextResponse.json(resources);
    } catch (error) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
