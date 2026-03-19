import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { getCurrentUser } from "@/lib/auth";
import { Prisma } from "@prisma/client";

export async function GET(req: Request) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'ADMIN' && user.role !== 'FACULTY')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const query = searchParams.get('query') || '';
        const filter = searchParams.get('filter') || '';

        let where: Prisma.StudentWhereInput = {};
        
        if (query) {
            where = {
                OR: [
                    { StudentName: { contains: query, mode: 'insensitive' } },
                    { Email: { contains: query, mode: 'insensitive' } },
                    { Phone: { contains: query, mode: 'insensitive' } }
                ]
            };
        }

        let orderBy: any = [
            { isActive: "desc" },
            { CreatedAt: "desc" }
        ];

        if (filter === 'name') {
            orderBy = { StudentName: 'asc' };
        } else if (filter === 'recent') {
            orderBy = { CreatedAt: 'desc' };
        }

        const students = await prisma.student.findMany({
            where,
            select: {
                StudentId: true,
                StudentName: true,
                Email: true,
                Phone: true,
                CreatedAt: true,
                isActive: true,
                Description: true,
            },
            orderBy
        });

        return NextResponse.json(students);
    } catch (error) {
        console.error("Error fetching students:", error);
        return NextResponse.json(
            { message: "Failed to fetch students" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const user = await getCurrentUser();
        if (!user || (user.role !== 'ADMIN' && user.role !== 'FACULTY')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { StudentName, Email, Phone, Password, Description, isActive } = body;

        if (!StudentName || !Email || !Phone || !Password) {
            return NextResponse.json(
                { message: "All fields are required" },
                { status: 400 }
            );
        }

        const existingStudent = await prisma.student.findUnique({
            where: { Email },
        });

        if (existingStudent) {
            return NextResponse.json(
                { message: "Email already exists" },
                { status: 409 }
            );
        }

        const hashedPassword = await bcrypt.hash(Password, 10);

        const student = await prisma.student.create({
            data: {
                StudentName,
                Email,
                Phone,
                Password: hashedPassword,
                Description,
                isActive: isActive !== undefined ? isActive : true,
            },
        });

        return NextResponse.json(
            {
                message: "Student created successfully",
                studentId: student.StudentId,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error creating student:", error);
        return NextResponse.json(
            { message: "Failed to create student" },
            { status: 500 }
        );
    }
}
