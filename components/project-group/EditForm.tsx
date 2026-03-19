'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function EditProjectGroupForm({
    initialData,
    projectTypes,
    staffMembers,
    students,
    baseUrl = '/faculty/project-group'
}: {
    initialData: any,
    projectTypes: any[],
    staffMembers: any[],
    students: any[],
    baseUrl?: string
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

            router.push(baseUrl);
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this project group?')) return;

        setDeleting(true);
        try {
            const res = await fetch(`/api/faculty/project-groups/${initialData.ProjectGroupId}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to delete group');
            }

            router.push(baseUrl);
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

            <div className="flex justify-between flex-wrap gap-4 pt-6">
                <button
                    disabled={deleting}
                    type="button"
                    onClick={handleDelete}
                    className="px-8 py-3 rounded-2xl font-bold bg-red-500/10 text-red-600 hover:bg-red-500/20 border border-red-500/20 transition-all"
                >
                    {deleting ? 'Deleting...' : 'Delete Group'}
                </button>
                <div className="flex gap-4">
                    <button type="button" onClick={() => router.back()} className="px-8 py-3 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-all">Cancel</button>
                    <button disabled={loading} type="submit" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20">
                        {loading ? 'Saving...' : 'Update Group'}
                    </button>
                </div>
            </div>
        </form>
    );
}
