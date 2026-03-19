'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function EditProjectGroupForm({
    initialData,
    projectTypes,
    staffMembers,
    students
}: {
    initialData: any,
    projectTypes: any[],
    staffMembers: any[],
    students: any[]
}) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        ProjectGroupName: initialData.ProjectGroupName,
        ProjectTypeId: initialData.ProjectTypeId.toString(),
        ProjectTitle: initialData.ProjectTitle,
        ProjectArea: initialData.ProjectArea,
        ProjectDescription: initialData.ProjectDescription || '',
        GuideStaffName: initialData.GuideStaffName || '',
        ConvenerStaffId: (initialData.ConvenerStaffId || '').toString(),
        ExpertStaffId: (initialData.ExpertStaffId || '').toString(),
        Description: initialData.Description || '',
    });

    const [members, setMembers] = useState<any[]>(initialData.Members.map((m: any) => ({
        StudentId: m.StudentId.toString(),
        IsGroupLeader: m.IsGroupLeader,
        StudentCGPA: m.StudentCGPA || '',
        Description: m.Description || ''
    })));

    const addMember = () => {
        setMembers([...members, { StudentId: '', IsGroupLeader: false, StudentCGPA: '', Description: '' }]);
    };

    const removeMember = (index: number) => {
        setMembers(members.filter((_, i) => i !== index));
    };

    const updateMember = (index: number, field: string, value: any) => {
        const newMembers = [...members];
        newMembers[index][field] = value;
        setMembers(newMembers);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch(`/api/faculty/project-groups/${initialData.ProjectGroupId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    Members: members.filter(m => m.StudentId !== '')
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to update group');
            }

            router.push('/faculty/project-group');
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this project group? This action cannot be undone.')) return;

        setDeleting(true);
        try {
            const res = await fetch(`/api/faculty/project-groups/${initialData.ProjectGroupId}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to delete group');
            }

            router.push('/faculty/project-group');
            router.refresh();
        } catch (err: any) {
            setError(err.message);
            setDeleting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm font-medium">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white border-b border-gray-100 dark:border-white/5 pb-2">Group Details</h3>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Group Name *</label>
                        <input
                            required
                            type="text"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:bg-white dark:focus:bg-neutral-900 focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.ProjectGroupName}
                            onChange={(e) => setFormData({ ...formData, ProjectGroupName: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Project Type *</label>
                        <select
                            required
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.ProjectTypeId}
                            onChange={(e) => setFormData({ ...formData, ProjectTypeId: e.target.value })}
                        >
                            {projectTypes.map(pt => <option key={pt.ProjectTypeId} value={pt.ProjectTypeId}>{pt.Name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Project Title *</label>
                        <input
                            required
                            type="text"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.ProjectTitle}
                            onChange={(e) => setFormData({ ...formData, ProjectTitle: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Project Area *</label>
                        <input
                            required
                            type="text"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.ProjectArea}
                            onChange={(e) => setFormData({ ...formData, ProjectArea: e.target.value })}
                        />
                    </div>
                </div>

                {/* Supervisor Info */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white border-b border-gray-100 dark:border-white/5 pb-2">Supervision</h3>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Guide Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.GuideStaffName}
                            onChange={(e) => setFormData({ ...formData, GuideStaffName: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Convener</label>
                        <select
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.ConvenerStaffId}
                            onChange={(e) => setFormData({ ...formData, ConvenerStaffId: e.target.value })}
                        >
                            <option value="">Select Convener</option>
                            {staffMembers.map(s => <option key={s.StaffId} value={s.StaffId}>{s.StaffName}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Expert</label>
                        <select
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.ExpertStaffId}
                            onChange={(e) => setFormData({ ...formData, ExpertStaffId: e.target.value })}
                        >
                            <option value="">Select Expert</option>
                            {staffMembers.map(s => <option key={s.StaffId} value={s.StaffId}>{s.StaffName}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            {/* Members Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/5 pb-2">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">Group Members</h3>
                    <button
                        type="button"
                        onClick={addMember}
                        className="text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                    >
                        + Add Student
                    </button>
                </div>

                <div className="space-y-4">
                    {members.map((member, index) => (
                        <div key={index} className="flex flex-wrap items-end gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-neutral-800/50 border border-gray-100 dark:border-white/5">
                            <div className="flex-1 min-w-[200px]">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Student</label>
                                <select
                                    required
                                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 outline-none focus:ring-2 focus:ring-indigo-500/20"
                                    value={member.StudentId}
                                    onChange={(e) => updateMember(index, 'StudentId', e.target.value)}
                                >
                                    <option value="">Select Student</option>
                                    {students.map(s => <option key={s.StudentId} value={s.StudentId}>{s.StudentName}</option>)}
                                </select>
                            </div>

                            <div className="w-24">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">CGPA</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/5 outline-none focus:ring-2 focus:ring-indigo-500/20"
                                    value={member.StudentCGPA}
                                    onChange={(e) => updateMember(index, 'StudentCGPA', e.target.value)}
                                />
                            </div>

                            <div className="flex items-center gap-2 mb-2">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    checked={member.IsGroupLeader}
                                    onChange={(e) => updateMember(index, 'IsGroupLeader', e.target.checked)}
                                />
                                <span className="text-xs font-bold text-gray-600 dark:text-neutral-400">Leader</span>
                            </div>

                            <button
                                type="button"
                                onClick={() => removeMember(index)}
                                className="mb-1 p-2 text-red-400 hover:text-red-600 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pt-6 flex flex-wrap justify-between gap-4">
                <button
                    disabled={deleting}
                    type="button"
                    onClick={handleDelete}
                    className="px-8 py-3 rounded-2xl font-bold bg-red-500/10 text-red-600 hover:bg-red-500/20 border border-red-500/20 transition-all active:scale-95"
                >
                    {deleting ? 'Deleting...' : 'Delete Group'}
                </button>

                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="px-8 py-3 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        disabled={loading}
                        type="submit"
                        className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 active:scale-95"
                    >
                        {loading ? 'Saving...' : 'Update Group'}
                    </button>
                </div>
            </div>
        </form>
    );
}
