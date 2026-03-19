'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Student {
    StudentId: number;
    StudentName: string;
    Email: string;
}

interface AttendanceRecord {
    StudentId: number;
    IsPresent: boolean;
    AttendanceRemarks: string;
}

export default function AttendanceForm({ 
    meetingId, 
    students, 
    initialAttendance,
    isCompleted = false
}: { 
    meetingId: number, 
    students: Student[], 
    initialAttendance: any[],
    isCompleted?: boolean
}) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [attendance, setAttendance] = useState<AttendanceRecord[]>(
        students.map(s => {
            const existing = initialAttendance.find(a => a.StudentId === s.StudentId);
            return {
                StudentId: s.StudentId,
                IsPresent: existing ? existing.IsPresent : false,
                AttendanceRemarks: existing ? existing.AttendanceRemarks || '' : ''
            };
        })
    );

    const togglePresence = (studentId: number) => {
        if (isCompleted) return;
        setAttendance(prev => prev.map(a => 
            a.StudentId === studentId ? { ...a, IsPresent: !a.IsPresent } : a
        ));
    };

    const updateRemarks = (studentId: number, remark: string) => {
        if (isCompleted) return;
        setAttendance(prev => prev.map(a => 
            a.StudentId === studentId ? { ...a, AttendanceRemarks: remark } : a
        ));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch(`/api/faculty/project-meetings/${meetingId}/attendance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ attendances: attendance })
            });

            if (res.ok) {
                router.push(`/faculty/project-meeting/${meetingId}`);
                router.refresh();
            } else {
                alert("Failed to save attendance");
            }
        } catch (error) {
            console.error(error);
            alert("Error saving attendance");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {isCompleted && (
                <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 rounded-2xl text-sm font-bold flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                    Attendance cannot be edited for completed meetings.
                </div>
            )}
            <div className="space-y-4">
                {students.map((student) => {
                    const record = attendance.find(a => a.StudentId === student.StudentId)!;
                    return (
                        <div 
                            key={student.StudentId}
                            className={`p-5 rounded-3xl border transition-all ${
                                record.IsPresent 
                                ? 'bg-indigo-50/50 dark:bg-indigo-500/5 border-indigo-200 dark:border-indigo-500/20' 
                                : 'bg-gray-50 dark:bg-white/5 border-gray-100 dark:border-white/5'
                            }`}
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg transition-all shadow-lg ${
                                        record.IsPresent 
                                        ? 'bg-indigo-600 text-white shadow-indigo-500/20' 
                                        : 'bg-gray-200 dark:bg-neutral-800 text-gray-500 dark:text-neutral-400'
                                    }`}>
                                        {student.StudentName.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900 dark:text-white capitalize leading-tight">
                                            {student.StudentName}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-neutral-500 mt-1 font-medium">
                                            {student.Email}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="flex-1">
                                        <input 
                                            type="text"
                                            disabled={isCompleted}
                                            placeholder="Remarks (Late, Leave, etc.)"
                                            className="w-full px-4 py-2 text-sm rounded-xl bg-white dark:bg-neutral-800 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all disabled:opacity-50"
                                            value={record.AttendanceRemarks}
                                            onChange={(e) => updateRemarks(student.StudentId, e.target.value)}
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        disabled={isCompleted}
                                        onClick={() => togglePresence(student.StudentId)}
                                        className={`px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                                            record.IsPresent 
                                            ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' 
                                            : 'bg-red-500/10 text-red-500 border border-red-500/20'
                                        } disabled:opacity-50`}
                                    >
                                        {record.IsPresent ? 'Present' : 'Absent'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="pt-8 flex justify-end gap-4 border-t border-gray-100 dark:border-white/5">
                <button 
                    type="button" 
                    onClick={() => router.back()}
                    className="px-8 py-3 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-all"
                >
                    Cancel
                </button>
                <button 
                    disabled={loading || isCompleted}
                    type="submit"
                    className="px-10 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black transition-all shadow-xl shadow-indigo-500/20 disabled:opacity-50 active:scale-95"
                >
                    {isCompleted ? 'Attendance Locked' : (loading ? 'Saving Attendance...' : 'Finalize Attendance')}
                </button>
            </div>
        </form>
    );
}
