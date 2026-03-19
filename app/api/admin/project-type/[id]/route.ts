import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = await params;
        const projectType = await prisma.projectType.findUnique({
            where: { ProjectTypeId: parseInt(id) }
        });

        if (!projectType) {
            return NextResponse.json({ message: "Project Type not found" }, { status: 404 });
        }

        return NextResponse.json(projectType);
    } catch (error) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = await params;
        const body = await req.json();
        const { Name, Description, isActive } = body;

        const projectType = await prisma.projectType.update({
            where: { ProjectTypeId: parseInt(id) },
            data: {
                Name,
                Description,
                isActive,
            }
        });

        return NextResponse.json(projectType);
    } catch (error) {
        return NextResponse.json({ message: "Failed to update project type" }, { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = await params;
        await prisma.projectType.delete({
            where: { ProjectTypeId: parseInt(id) }
        });

        return NextResponse.json({ message: "Project Type deleted successfully" });
    } catch (error) {
        return NextResponse.json({ message: "Failed to delete project type" }, { status: 500 });
    }
}
