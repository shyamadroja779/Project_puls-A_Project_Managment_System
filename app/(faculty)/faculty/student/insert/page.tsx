import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import StudentInsertForm from './StudentInsertForm';

export default async function FacultyStudentInsertPage() {
    const user = await getCurrentUser();
    if (!user || user.role !== 'FACULTY') redirect('/login');

    return (
        <div className="p-6 md:p-12 font-sans animate-fade-in-up min-h-screen flex justify-center items-start">
            <StudentInsertForm />
        </div>
    );
}
