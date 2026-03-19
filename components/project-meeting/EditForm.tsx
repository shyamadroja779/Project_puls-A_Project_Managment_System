'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditProjectMeetingForm({
    initialData,
    projectGroups,
    staffMembers,
    baseUrl = '/faculty/project-meeting'
}: {
    initialData: any,
    projectGroups: any[],
    staffMembers: any[],
    baseUrl?: string
}) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');

    const formattedDate = initialData.MeetingDateTime ? new Date(initialData.MeetingDateTime).toISOString().slice(0, 16) : '';
    const formattedStatusDatetime = initialData.MeetingStatusDatetime ? new Date(initialData.MeetingStatusDatetime).toISOString().slice(0, 16) : '';

    const [formData, setFormData] = useState({
        ProjectGroupId: initialData.ProjectGroupId.toString(),
        GuideStaffId: initialData.GuideStaffId.toString(),
        MeetingDateTime: formattedDate,
        MeetingPurpose: initialData.MeetingPurpose || '',
        MeetingLocation: initialData.MeetingLocation || '',
        MeetingNotes: initialData.MeetingNotes || '',
        MeetingStatus: initialData.MeetingStatus || 'Scheduled',
        MeetingStatusDescription: initialData.MeetingStatusDescription || '',
        MeetingStatusDatetime: formattedStatusDatetime,
        Description: initialData.Description || '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch(`/api/faculty/project-meetings/${initialData.ProjectMeetingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to update meeting');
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
        if (!confirm('Are you sure you want to delete this meeting? This action cannot be undone.')) return;

        setDeleting(true);
        try {
            const res = await fetch(`/api/faculty/project-meetings/${initialData.ProjectMeetingId}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to delete meeting');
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
            <div className="flex justify-between items-center bg-indigo-50 dark:bg-indigo-500/5 p-6 rounded-[2rem] border border-indigo-100 dark:border-indigo-500/10">
                <div>
                    <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Meeting Control</h2>
                    <p className="text-xs text-indigo-600/60 dark:text-indigo-400/60 font-bold">Mark student presence and participation</p>
                </div>
                <Link
                    href={`${baseUrl}/${initialData.ProjectMeetingId}/attendance`}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                    Mark Attendance
                </Link>
            </div>

            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm font-medium">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white border-b border-gray-100 dark:border-white/5 pb-2">Meeting Details</h3>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Project Group *</label>
                        <select
                            required
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:bg-white dark:focus:bg-neutral-900 focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.ProjectGroupId}
                            onChange={(e) => setFormData({ ...formData, ProjectGroupId: e.target.value })}
                        >
                            {projectGroups.map(pg => <option key={pg.ProjectGroupId} value={pg.ProjectGroupId}>{pg.ProjectGroupName}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Guide/Staff *</label>
                        <select
                            required
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.GuideStaffId}
                            onChange={(e) => setFormData({ ...formData, GuideStaffId: e.target.value })}
                        >
                            {staffMembers.map(s => <option key={s.StaffId} value={s.StaffId}>{s.StaffName}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Meeting Date & Time *</label>
                        <input
                            required
                            type="datetime-local"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.MeetingDateTime}
                            onChange={(e) => setFormData({ ...formData, MeetingDateTime: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Location</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.MeetingLocation}
                            onChange={(e) => setFormData({ ...formData, MeetingLocation: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white border-b border-gray-100 dark:border-white/5 pb-2">Agenda & Status</h3>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Purpose/Agenda *</label>
                        <input
                            required
                            type="text"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.MeetingPurpose}
                            onChange={(e) => setFormData({ ...formData, MeetingPurpose: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Meeting Status *</label>
                        <select
                            required
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.MeetingStatus}
                            onChange={(e) => setFormData({ ...formData, MeetingStatus: e.target.value })}
                        >
                            <option value="Scheduled">Scheduled</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                            <option value="Postponed">Postponed</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Status Description</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.MeetingStatusDescription}
                            onChange={(e) => setFormData({ ...formData, MeetingStatusDescription: e.target.value })}
                        />
                    </div>
                    <div className="pt-2">
                        <label className="flex items-center gap-3 bg-indigo-50/50 dark:bg-indigo-900/10 p-3 rounded-xl border border-indigo-100 dark:border-indigo-500/20 cursor-pointer">
                            <input
                                type="checkbox"
                                className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 transition-all"
                                onChange={(e) => setFormData({
                                    ...formData,
                                    MeetingStatusDatetime: e.target.checked ? new Date().toISOString().slice(0, 16) : ''
                                })}
                            />
                            <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300">Update Status Timestamp to Now</span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white border-b border-gray-100 dark:border-white/5 pb-2">Notes</h3>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Meeting Notes</label>
                    <textarea
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none resize-y"
                        value={formData.MeetingNotes}
                        onChange={(e) => setFormData({ ...formData, MeetingNotes: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">General Description</label>
                    <textarea
                        rows={2}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none resize-y"
                        value={formData.Description}
                        onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                    />
                </div>
            </div>

            <div className="flex justify-between flex-wrap gap-4 pt-6">
                <button
                    disabled={deleting}
                    type="button"
                    onClick={handleDelete}
                    className="px-8 py-3 rounded-2xl font-bold bg-red-500/10 text-red-600 hover:bg-red-500/20 border border-red-500/20 transition-all"
                >
                    {deleting ? 'Deleting...' : 'Delete Meeting'}
                </button>
                <div className="flex gap-4">
                    <button type="button" onClick={() => router.back()} className="px-8 py-3 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-all">Cancel</button>
                    <button disabled={loading} type="submit" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50">
                        {loading ? 'Saving...' : 'Update Meeting'}
                    </button>
                </div>
            </div>
        </form>
    );
}
