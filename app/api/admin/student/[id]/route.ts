import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getCurrentUser, canManageStudent } from "@/lib/auth";

// Fetch a single student
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'ADMIN' && user.role !== 'FACULTY')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const studentId = parseInt(id);

        if (isNaN(studentId)) {
            return NextResponse.json({ error: "Student ID is required" }, { status: 400 });
        }

        // Authorization check
        const allowed = await canManageStudent(user, studentId);
        if (!allowed) {
            return NextResponse.json({ error: "Forbidden: You are not assigned to this student" }, { status: 403 });
        }

        const student = await prisma.student.findUnique({
            where: {
                StudentId: studentId
            }
        });

        if (!student) {
            return NextResponse.json({ error: "Student not found" }, { status: 404 });
        }

        return NextResponse.json(student, { status: 200 });
    } catch (error) {
        console.error("Error fetching student:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// Update a student
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'ADMIN' && user.role !== 'FACULTY')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const studentId = parseInt(id);
        const body = await req.json();

        if (isNaN(studentId)) {
            return NextResponse.json({ error: "Student ID is required" }, { status: 400 });
        }

        // Authorization check
        const allowed = await canManageStudent(user, studentId);
        if (!allowed) {
            return NextResponse.json({ error: "Forbidden: You cannot manage this student" }, { status: 403 });
        }

        const { StudentName, Email, Phone, Description, Password, isActive } = body;

        // Prepare update data
        const updateData: any = {
            StudentName,
            Email,
            Phone,
            Description,
            isActive: isActive !== undefined ? isActive : undefined,
            UpdatedAt: new Date()
        };

        // Only update password if provided
        if (Password) {
            updateData.Password = Password;
        }

        const student = await prisma.student.findUnique({
            where: {
                StudentId: studentId
            }
        });

        if (!student) {
            return NextResponse.json({ error: "Student not found" }, { status: 404 });
        }

        const updatedStudent = await prisma.student.update({
            where: {
                StudentId: studentId
            },
            data: updateData
        });

        return NextResponse.json({ message: "Student updated successfully", student: updatedStudent }, { status: 200 });
    } catch (error: any) {
        console.error("Error updating student:", error);

        // Handle unique constraint violations
        if (error.code === 'P2002') {
            const field = error.meta?.target?.[0] || 'field';
            return NextResponse.json({ error: `A student with this ${field} already exists.` }, { status: 400 });
        }

        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// Delete a student
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'ADMIN' && user.role !== 'FACULTY')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const studentId = parseInt(id);

        if (isNaN(studentId)) {
            return NextResponse.json({ error: "Student ID is required" }, { status: 400 });
        }

        // Authorization check
        const allowed = await canManageStudent(user, studentId);
        if (!allowed) {
            return NextResponse.json({ error: "Forbidden: You cannot delete this student" }, { status: 403 });
        }

        const student = await prisma.student.findUnique({
            where: { StudentId: studentId }
        });

        if (!student) {
            return NextResponse.json({ error: "Student not found" }, { status: 404 });
        }

        if (student.isActive) {
            // Soft delete
            await prisma.student.update({
                where: { StudentId: studentId },
                data: { isActive: false }
            });
            return NextResponse.json({ message: "Student deactivated successfully" }, { status: 200 });
        } else {
            // Hard delete
            await prisma.student.delete({
                where: { StudentId: studentId }
            });
            return NextResponse.json({ message: "Student permanently deleted" }, { status: 200 });
        }
    } catch (error) {
        console.error("Error deleting student:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
