import { prisma } from '@/lib/prisma'; // Adjust path based on where you saved your prisma client

export default async function TestPage() {
    // This tries to fetch all students from your existing table
    const students = await prisma.student.findMany({
        where: {
            isActive: true
        }
    });

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold">Database Test</h1>
            <pre>{JSON.stringify(students, null, 2)}</pre>
        </div>
    );
}