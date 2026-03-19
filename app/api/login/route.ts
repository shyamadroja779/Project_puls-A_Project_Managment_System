import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { signToken, signRefreshToken } from "@/lib/jwt";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const email = body?.email;
        const password = body?.password;

        if (!email || !password) {
            return NextResponse.json(
                { message: "Missing email or password" },
                { status: 400 }
            );
        }

        let userObj: any = null;
        let userRole: "ADMIN" | "FACULTY" | "STUDENT" | null = null;
        let userId: number = 0;
        let dbPassword = "";

        // 1. Check ADMIN
        const admin = await prisma.admin.findFirst({
            where: { email: String(email), isActive: true },
        });

        if (admin) {
            userObj = admin;
            userRole = "ADMIN";
            userId = admin.adminId;
            dbPassword = admin.password;
        } else {
            // 2. Check FACULTY
            const faculty = await prisma.staff.findUnique({
                where: { Email: String(email), isActive: true },
            });
            if (faculty) {
                userObj = faculty;
                userRole = "FACULTY";
                userId = faculty.StaffId;
                dbPassword = faculty.Password;
            } else {
                // 3. Check STUDENT
                const student = await prisma.student.findUnique({
                    where: { Email: String(email), isActive: true },
                });
                if (student) {
                    userObj = student;
                    userRole = "STUDENT";
                    userId = student.StudentId;
                    dbPassword = student.Password;
                }
            }
        }

        if (!userObj || !userRole) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 401 }
            );
        }

        const isPasswordValid = await bcrypt.compare(password, dbPassword);
        if (!isPasswordValid) {
            return NextResponse.json(
                { message: "Invalid credentials" },
                { status: 401 }
            );
        }

        const token = await signToken({ id: userId, role: userRole });
        const refreshToken = await signRefreshToken({ id: userId, role: userRole });

        const cookieStore = await cookies();

        cookieStore.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        cookieStore.set("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 7 * 24 * 60 * 60, // 7 days
        });

        return NextResponse.json({ success: true, role: userRole });
    } catch (error) {
        console.error("LOGIN API ERROR:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
