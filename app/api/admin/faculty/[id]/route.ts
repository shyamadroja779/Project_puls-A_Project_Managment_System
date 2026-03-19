import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

// Fetch a single faculty member
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;

        if (!id) {
            return NextResponse.json({ error: "Staff ID is required" }, { status: 400 });
        }

        const faculty = await prisma.staff.findUnique({
            where: {
                StaffId: parseInt(id)
            }
        });

        if (!faculty) {
            return NextResponse.json({ error: "Faculty member not found" }, { status: 404 });
        }

        return NextResponse.json(faculty, { status: 200 });
    } catch (error) {
        console.error("Error fetching faculty:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// Update a faculty member
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const body = await req.json();

        if (!id) {
            return NextResponse.json({ error: "Staff ID is required" }, { status: 400 });
        }

        const { StaffName, Email, Phone, Role, Description, Password, isActive } = body;

        // Prepare update data
        const updateData: any = {
            StaffName,
            Email,
            Phone,
            Role,
            Description,
            isActive: isActive !== undefined ? isActive : undefined,
            UpdatedAt: new Date()
        };

        // Only update password if provided
        if (Password) {
            const hashedPassword = await bcrypt.hash(Password, 10);
            updateData.Password = hashedPassword;
        }

        const faculty = await prisma.staff.findUnique({
            where: {
                StaffId: parseInt(id)
            }
        });

        if (!faculty) {
            return NextResponse.json({ error: "Faculty member not found or inactive" }, { status: 404 });
        }

        const updatedFaculty = await prisma.staff.update({
            where: {
                StaffId: parseInt(id)
            },
            data: updateData
        });

        return NextResponse.json({ message: "Faculty member updated successfully", faculty: updatedFaculty }, { status: 200 });
    } catch (error: any) {
        console.error("Error updating faculty:", error);

        // Handle unique constraint violations
        if (error.code === 'P2002') {
            const field = error.meta?.target?.[0] || 'field';
            return NextResponse.json({ error: `A staff member with this ${field} already exists.` }, { status: 400 });
        }

        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// Delete a faculty member
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;

        if (!id) {
            return NextResponse.json({ error: "Staff ID is required" }, { status: 400 });
        }

        const faculty = await prisma.staff.findUnique({
            where: { StaffId: parseInt(id) }
        });

        if (!faculty) {
            return NextResponse.json({ error: "Faculty member not found" }, { status: 404 });
        }

        if (faculty.isActive) {
            // Soft delete
            await prisma.staff.update({
                where: { StaffId: parseInt(id) },
                data: { isActive: false }
            });
            return NextResponse.json({ message: "Faculty member deactivated successfully" }, { status: 200 });
        } else {
            // Hard delete
            await prisma.staff.delete({
                where: { StaffId: parseInt(id) }
            });
            return NextResponse.json({ message: "Faculty member permanently deleted" }, { status: 200 });
        }
    } catch (error) {
        console.error("Error deleting faculty:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
