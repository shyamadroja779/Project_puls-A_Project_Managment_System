import React from 'react';
import { prisma } from '@/lib/prisma';
import { notFound, redirect } from 'next/navigation';
import { getCurrentUser, canManageStudent } from '@/lib/auth';
import EditStudentForm from './EditStudentForm';

export default async function EditFacultyStudentPage({ params }: { params: Promise<{ id: string }> }) {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    const { id } = await params;
    const studentId = parseInt(id);

    if (isNaN(studentId)) return notFound();

    // Authorization check
    const allowed = await canManageStudent(user, studentId);
    if (!allowed) {
        redirect('/faculty/student');
    }

    const student = await prisma.student.findUnique({
        where: { StudentId: studentId },
        select: {
            StudentId: true,
            StudentName: true,
            Email: true,
            Phone: true,
            Description: true,
            isActive: true,
        }
    });

    if (!student) return notFound();

    return (
        <div className="p-6 md:p-12 font-sans animate-fade-in-up min-h-screen flex justify-center items-start">
            <EditStudentForm student={student} />
        </div>
    );
}
