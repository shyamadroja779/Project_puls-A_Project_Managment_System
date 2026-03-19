import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const projectTypes = await prisma.projectType.findMany({
            orderBy: { CreatedAt: "desc" }
        });
        return NextResponse.json(projectTypes);
    } catch (error) {
        return NextResponse.json({ message: "Failed to fetch project types" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { Name, Description, isActive } = body;

        if (!Name) {
            return NextResponse.json({ message: "Name is required" }, { status: 400 });
        }

        const projectType = await prisma.projectType.create({
            data: {
                Name,
                Description,
                isActive: isActive !== undefined ? isActive : true,
                UpdatedAt: new Date()
            }
        });

        return NextResponse.json(projectType, { status: 201 });
    } catch (error) {
        console.error("CREATE PROJECT TYPE ERROR:", error);
        return NextResponse.json({ message: "Failed to create project type" }, { status: 500 });
    }
}
