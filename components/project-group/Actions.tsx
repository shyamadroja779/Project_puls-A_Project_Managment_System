'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function ProjectStatusManager({ groupId, currentStatus }: { groupId: number, currentStatus: string }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const toggleStatus = async () => {
        const nextStatus = currentStatus === 'Completed' ? 'In Progress' : 'Completed';
        if (!confirm(`Are you sure you want to change status to ${nextStatus}?`)) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/faculty/project-groups/${groupId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ Status: nextStatus })
            });

            if (res.ok) router.refresh();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button 
            disabled={loading}
            onClick={toggleStatus}
            className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg active:scale-95 ${
                currentStatus === 'Completed' 
                ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20' 
                : 'bg-green-600 hover:bg-green-700 text-white shadow-green-600/20'
            }`}
        >
            {loading ? 'Processing...' : (currentStatus === 'Completed' ? 'Re-open Project' : 'Mark as Completed')}
        </button>
    );
}

export function ResourceForm({ groupId }: { groupId: number }) {
    const [title, setTitle] = useState('');
    const [link, setLink] = useState('');
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`/api/faculty/project-groups/${groupId}/resources`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ Title: title, Link: link, Type: 'Link' })
            });
            if (res.ok) {
                setTitle('');
                setLink('');
                setIsOpen(false);
                router.refresh();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return (
        <button 
            onClick={() => setIsOpen(true)}
            className="w-full py-4 border-2 border-dashed border-gray-200 dark:border-white/10 rounded-3xl text-gray-400 hover:text-indigo-600 hover:border-indigo-500/40 transition-all font-bold text-sm"
        >
            + Add New Resource
        </button>
    );

    return (
        <form onSubmit={handleSubmit} className="p-6 bg-gray-50 dark:bg-white/5 rounded-3xl space-y-4">
            <input 
                required
                className="w-full px-4 py-2 rounded-xl bg-white dark:bg-neutral-800 border border-gray-200 dark:border-white/10 outline-none focus:ring-2 focus:ring-indigo-500/20"
                placeholder="Resource Title (e.g. SRS Document)"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <input 
                required
                className="w-full px-4 py-2 rounded-xl bg-white dark:bg-neutral-800 border border-gray-200 dark:border-white/10 outline-none focus:ring-2 focus:ring-indigo-500/20"
                placeholder="https://..."
                value={link}
                onChange={e => setLink(e.target.value)}
            />
            <div className="flex gap-2">
                <button 
                    type="submit" 
                    disabled={loading}
                    className="flex-1 py-2 bg-indigo-600 text-white rounded-xl font-bold text-xs"
                >
                    {loading ? 'Saving...' : 'Save Resource'}
                </button>
                <button 
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 bg-gray-200 dark:bg-neutral-700 rounded-xl font-bold text-xs"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

export function SuggestionForm({ groupId }: { groupId: number }) {
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`/api/faculty/project-groups/${groupId}/suggestions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ Content: content })
            });
            if (res.ok) {
                setContent('');
                router.refresh();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
             <textarea 
                required
                className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 outline-none focus:ring-2 focus:ring-indigo-500/20 min-h-[100px] text-sm"
                placeholder="Add a suggestion or technical advice for the team..."
                value={content}
                onChange={e => setContent(e.target.value)}
            />
            <button 
                type="submit" 
                disabled={loading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold text-xs shadow-lg shadow-indigo-500/20"
            >
                {loading ? 'Posting...' : 'Post Suggestion'}
            </button>
        </form>
    );
}
