'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateProjectMeetingForm({
    projectGroups,
    staffMembers,
    baseUrl = '/faculty/project-meeting'
}: {
    projectGroups: any[],
    staffMembers: any[],
    baseUrl?: string
}) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        ProjectGroupId: '',
        GuideStaffId: '',
        MeetingDateTime: '',
        MeetingPurpose: '',
        MeetingLocation: '',
        MeetingNotes: '',
        MeetingStatus: 'Scheduled',
        MeetingStatusDescription: '',
        Description: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/faculty/project-meetings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to schedule meeting');
            }

            router.push(baseUrl);
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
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
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white border-b border-gray-100 dark:border-white/5 pb-2">Meeting Details</h3>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">Project Group *</label>
                        <select
                            required
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:bg-white dark:focus:bg-neutral-900 focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                            value={formData.ProjectGroupId}
                            onChange={(e) => setFormData({ ...formData, ProjectGroupId: e.target.value })}
                        >
                            <option value="">Select Project Group</option>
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
                            <option value="">Select Guide</option>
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
                            placeholder="Room 101, Online, etc."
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
                            placeholder="Initial Review, Progress Check..."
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
                            placeholder="Reason for cancellation, etc."
                            value={formData.MeetingStatusDescription}
                            onChange={(e) => setFormData({ ...formData, MeetingStatusDescription: e.target.value })}
                        />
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
                        placeholder="Discussion points, action items..."
                        value={formData.MeetingNotes}
                        onChange={(e) => setFormData({ ...formData, MeetingNotes: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-neutral-300 mb-1">General Description</label>
                    <textarea
                        rows={2}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-transparent focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none resize-y"
                        placeholder="Additional context if any..."
                        value={formData.Description}
                        onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                    />
                </div>
            </div>

            <div className="pt-6 flex justify-end gap-4">
                <button type="button" onClick={() => router.back()} className="px-8 py-3 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-all">Cancel</button>
                <button disabled={loading} type="submit" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 tracking-wide">
                    {loading ? 'Processing...' : 'Schedule Meeting'}
                </button>
            </div>
        </form>
    );
}
