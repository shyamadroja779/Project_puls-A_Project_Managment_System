import { cookies } from "next/headers";
import { verifyToken, AuthPayload } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";

export async function getCurrentUser(): Promise<AuthPayload | null> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) return null;

        const payload = await verifyToken(token);
        return payload;
    } catch (error) {
        return null;
    }
}

export async function isStaffAssignedToGroup(staffId: number, groupId: number) {
    const group = await prisma.projectGroup.findUnique({
        where: { ProjectGroupId: groupId },
        select: {
            GuideStaffId: true,
            ConvenerStaffId: true,
            ExpertStaffId: true
        }
    });

    if (!group) return false;

    return (
        group.GuideStaffId === staffId ||
        group.ConvenerStaffId === staffId ||
        group.ExpertStaffId === staffId
    );
}

export async function isStaffAssignedToStudent(staffId: number, studentId: number) {
    const count = await prisma.projectGroup.count({
        where: {
            OR: [
                { GuideStaffId: staffId },
                { ConvenerStaffId: staffId },
                { ExpertStaffId: staffId }
            ],
            Members: {
                some: {
                    StudentId: studentId
                }
            }
        }
    });

    return count > 0;
}

export async function canManageStudent(user: AuthPayload, studentId: number) {
    if (user.role === 'ADMIN') return true;
    if (user.role === 'FACULTY') return true;
    return false;
}
