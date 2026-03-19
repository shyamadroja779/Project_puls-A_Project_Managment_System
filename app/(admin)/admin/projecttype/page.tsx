'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// --- Icons ---
function IconPlus({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14m-7-7v14" /></svg>;
}

function IconEdit({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>;
}

function IconTrash({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>;
}

function IconLoader({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`animate-spin ${className}`}><line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" /><line x1="4.93" y1="4.93" x2="7.76" y2="7.76" /><line x1="16.24" y1="16.24" x2="19.07" y2="19.07" /><line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" /><line x1="4.93" y1="19.07" x2="7.76" y2="16.24" /><line x1="16.24" y1="7.76" x2="19.07" y2="4.93" /></svg>;
}

interface ProjectType {
    ProjectTypeId: number;
    Name: string;
    Description: string | null;
    isActive: boolean;
    CreatedAt: string;
}

export default function ProjectTypeManager() {
    const [projectTypes, setProjectTypes] = useState<ProjectType[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<ProjectType | null>(null);
    const [formData, setFormData] = useState({ Name: '', Description: '', isActive: true });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const router = useRouter();

    useEffect(() => {
        fetchProjectTypes();
    }, []);

    const fetchProjectTypes = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/admin/project-type');
            if (res.ok) {
                const data = await res.json();
                setProjectTypes(data);
            } else if (res.status === 401) {
                router.push('/login');
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (item?: ProjectType) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                Name: item.Name,
                Description: item.Description || '',
                isActive: item.isActive
            });
        } else {
            setEditingItem(null);
            setFormData({ Name: '', Description: '', isActive: true });
        }
        setError('');
        setModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        const url = editingItem
            ? `/api/admin/project-type/${editingItem.ProjectTypeId}`
            : '/api/admin/project-type';

        const method = editingItem ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setModalOpen(false);
                fetchProjectTypes();
            } else {
                const data = await res.json();
                setError(data.message || 'Something went wrong');
            }
        } catch (err) {
            setError('Connection error');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this project type?')) return;

        try {
            const res = await fetch(`/api/admin/project-type/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                fetchProjectTypes();
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-full p-4 md:p-8 font-sans transition-all duration-500 animate-in fade-in">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-extrabold tracking-tight dark:text-white text-gray-900">
                            Project <span className="text-indigo-500">Categories</span>
                        </h1>
                        <p className="text-gray-500 dark:text-neutral-400 font-light">
                            Define and manage different project frameworks for your students.
                        </p>
                    </div>
                    <button
                        onClick={() => handleOpenModal()}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.98]"
                    >
                        <IconPlus />
                        Add New Type
                    </button>
                </div>

                {/* Table/Card List */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-24 space-y-4">
                        <IconLoader className="w-10 h-10 text-indigo-500" />
                        <p className="text-gray-400 animate-pulse font-light tracking-widest uppercase text-[10px]">Synchronizing Matrix...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projectTypes.map((pt) => (
                            <div
                                key={pt.ProjectTypeId}
                                className="group relative bg-white dark:bg-neutral-900/40 backdrop-blur-xl border border-gray-100 dark:border-white/5 rounded-[2rem] p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${pt.isActive
                                            ? 'bg-green-500/10 text-green-600 border-green-500/20'
                                            : 'bg-red-500/10 text-red-600 border-red-500/20'
                                            }`}>
                                            {pt.isActive ? 'Active' : 'Inactive'}
                                        </div>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => handleOpenModal(pt)}
                                                className="p-2 rounded-xl bg-gray-50 dark:bg-white/5 text-gray-500 hover:text-indigo-500 dark:text-neutral-500 dark:hover:text-indigo-400 transition-colors"
                                            >
                                                <IconEdit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(pt.ProjectTypeId)}
                                                className="p-2 rounded-xl bg-gray-50 dark:bg-white/5 text-gray-500 hover:text-red-500 dark:text-neutral-500 dark:hover:text-red-400 transition-colors"
                                            >
                                                <IconTrash className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-bold dark:text-white text-gray-800 group-hover:text-indigo-500 transition-colors">{pt.Name}</h3>
                                        <p className="text-sm text-gray-500 dark:text-neutral-400 line-clamp-3 leading-relaxed font-light">
                                            {pt.Description || 'No description provided.'}
                                        </p>
                                    </div>
                                </div>
                                <div className="pt-6 mt-6 border-t border-gray-50 dark:border-white/5">
                                    <span className="text-[10px] font-bold text-gray-400 dark:text-neutral-600 uppercase tracking-widest">
                                        Created: {new Date(pt.CreatedAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && projectTypes.length === 0 && (
                    <div className="bg-gray-50 dark:bg-neutral-900/20 rounded-[3rem] border-2 border-dashed border-gray-200 dark:border-white/5 p-20 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-white dark:bg-white/5 flex items-center justify-center mx-auto mb-6 shadow-sm">
                            <IconPlus className="w-8 h-8 text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-2">No project types yet</h3>
                        <p className="text-gray-500 dark:text-neutral-500 font-light mb-8 max-w-sm mx-auto">Start by creating your first project category or framework.</p>
                        <button
                            onClick={() => handleOpenModal()}
                            className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline underline-offset-8"
                        >
                            Click here to add one
                        </button>
                    </div>
                )}
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm animate-in fade-in duration-300"
                        onClick={() => !submitting && setModalOpen(false)}
                    />
                    <div className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-300 scale-100">
                        <div className="p-8">
                            <div className="mb-8 text-center sm:text-left">
                                <h2 className="text-2xl font-black dark:text-white text-gray-900">
                                    {editingItem ? 'Refine Type' : 'Create Type'}
                                </h2>
                                <p className="text-gray-500 dark:text-neutral-500 text-sm font-light mt-1">
                                    Fill in the details for the project framework.
                                </p>
                            </div>

                            {error && (
                                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 dark:text-neutral-500 ml-1">Title</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-neutral-950 border border-gray-100 dark:border-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                        placeholder="e.g. Major Project Phase 1"
                                        value={formData.Name}
                                        onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 dark:text-neutral-500 ml-1">Brief Abstract</label>
                                    <textarea
                                        rows={4}
                                        className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-neutral-950 border border-gray-100 dark:border-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
                                        placeholder="Outline the scope and requirements..."
                                        value={formData.Description}
                                        onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                                    />
                                </div>

                                <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-neutral-950 border border-gray-100 dark:border-white/5">
                                    <input
                                        type="checkbox"
                                        id="isActive"
                                        className="w-5 h-5 rounded-lg border-white/10 dark:bg-neutral-900 text-indigo-500 focus:ring-0 focus:ring-offset-0"
                                        checked={formData.isActive}
                                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                    />
                                    <label htmlFor="isActive" className="text-sm font-medium text-gray-700 dark:text-neutral-300 cursor-pointer select-none">
                                        Mark as Active
                                    </label>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setModalOpen(false)}
                                        className="flex-1 py-4 px-6 rounded-2xl bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-white font-bold hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="flex-1 py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-xl shadow-indigo-600/20 active:scale-[0.98] transition-all disabled:opacity-50"
                                    >
                                        {submitting ? <IconLoader className="w-5 h-5 mx-auto" /> : (editingItem ? 'Update' : 'Publish')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
