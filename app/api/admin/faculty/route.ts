import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { StaffName, Email, Phone, Password, Role, Description, isActive } = body;

        if (!StaffName || !Email || !Phone || !Password || !Role) {
            return NextResponse.json(
                { message: "All required fields must be provided" },
                { status: 400 }
            );
        }

        const existingStaff = await prisma.staff.findUnique({
            where: { Email },
        });

        if (existingStaff) {
            return NextResponse.json(
                { message: "Faculty with this email already exists" },
                { status: 409 }
            );
        }

        const hashedPassword = await bcrypt.hash(Password, 10);

        const faculty = await prisma.staff.create({
            data: {
                StaffName,
                Email,
                Phone,
                Password: hashedPassword,
                Role,
                Description,
                isActive: isActive !== undefined ? isActive : true,
            },
        });

        return NextResponse.json(
            {
                message: "Faculty created successfully",
                facultyId: faculty.StaffId,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error creating faculty:", error);
        return NextResponse.json(
            { message: "Failed to create faculty profile" },
            { status: 500 }
        );
    }
}
