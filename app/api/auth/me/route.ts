import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return NextResponse.json(
                { message: "Not authenticated" },
                { status: 401 }
            );
        }

        const payload = await verifyToken(token);
        if (!payload) {
            return NextResponse.json(
                { message: "Invalid token" },
                { status: 401 }
            );
        }

        let userData = null;

        if (payload.role === "ADMIN") {
            userData = await prisma.admin.findUnique({
                where: { adminId: payload.id },
                select: { name: true, email: true }
            });
        } else if (payload.role === "FACULTY") {
            userData = await prisma.staff.findUnique({
                where: { StaffId: payload.id },
                select: { StaffName: true, Email: true }
            });
        } else if (payload.role === "STUDENT") {
            userData = await prisma.student.findUnique({
                where: { StudentId: payload.id },
                select: { StudentName: true, Email: true }
            });
        }

        if (!userData) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        // Standardize keys
        const user = {
            name: (userData as any).name || (userData as any).StaffName || (userData as any).StudentName,
            email: (userData as any).email || (userData as any).Email,
            role: payload.role
        };

        return NextResponse.json(user);
    } catch (error) {
        console.error("GET ME ERROR:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
