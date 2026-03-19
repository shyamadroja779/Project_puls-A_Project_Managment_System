'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function AdminFacultyInsert() {
    const [staffName, setStaffName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('');
    const [description, setDescription] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleInsertFaculty(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError('');

        const payload = {
            StaffName: staffName,
            Email: email,
            Phone: phone,
            Password: password,
            Role: role,
            Description: description,
            isActive: isActive,
        };

        try {
            const res = await fetch('/api/admin/faculty', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            let data;
            try {
                data = await res.json();
            } catch (error) {
                setError("Server returned invalid response");
                setLoading(false);
                return;
            }

            if (!res.ok) {
                setError(data.message || data.error || "Faculty onboard Failed");
                setLoading(false);
                return;
            }
            router.push("/admin/faculty");
            router.refresh();
        } catch (error) {
            setError("Something went wrong");
            console.error('Error:', error);
            setLoading(false);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="p-6 md:p-12 font-sans animate-fade-in-up min-h-screen flex justify-center items-start selection:bg-indigo-500/30">
            <div className="w-full max-w-2xl">
                {/* Header */}
                <div className="mb-8 text-center md:text-left">
                    <Link href="/admin/faculty" className="inline-flex items-center text-sm text-gray-500 hover:text-indigo-500 mb-4 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Faculty Directory
                    </Link>
                    <h1 className="text-4xl font-black tracking-tighter text-gray-900 dark:text-white leading-tight">
                        Onboard <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">Expert</span>
                    </h1>
                    <p className="text-gray-500 dark:text-neutral-400 mt-2 font-medium">Create a new faculty profile and define their academic role.</p>
                </div>

                {/* Form Card */}
                <div className="bg-white dark:bg-neutral-900/40 backdrop-blur-2xl border border-gray-200 dark:border-white/5 rounded-[2.5rem] shadow-2xl overflow-hidden shadow-gray-200/50 dark:shadow-none">
                    <div className="p-10">
                        {error && (
                            <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-600 dark:text-red-400 text-sm flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                <span className="font-bold">{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleInsertFaculty} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label htmlFor="staffName" className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-neutral-500 ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        id="staffName"
                                        required
                                        className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                                        placeholder="Dr. Sarah Mitchell"
                                        value={staffName}
                                        onChange={(e) => setStaffName(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-neutral-500 ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                                        placeholder="sarah.m@institution.edu"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label htmlFor="phone" className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-neutral-500 ml-1">Phone Number</label>
                                    <input
                                        type="text"
                                        id="phone"
                                        required
                                        className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                                        placeholder="+1 (555) 000-0000"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="role" className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-neutral-500 ml-1">Academic Role</label>
                                    <select
                                        id="role"
                                        required
                                        className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium appearance-none"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="" disabled className="dark:bg-neutral-900">Select Role</option>
                                        <option value="Professor" className="dark:bg-neutral-900">Professor</option>
                                        <option value="Associate Professor" className="dark:bg-neutral-900">Associate Professor</option>
                                        <option value="Assistant Professor" className="dark:bg-neutral-900">Assistant Professor</option>
                                        <option value="Lecturer" className="dark:bg-neutral-900">Lecturer</option>
                                        <option value="Researcher" className="dark:bg-neutral-900">Researcher</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label htmlFor="password" className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-neutral-500 ml-1">Account Password</label>
                                <input
                                    type="password"
                                    id="password"
                                    required
                                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <div className="space-y-3">
                                <label htmlFor="description" className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-neutral-500 ml-1">Biography / Expertise (Optional)</label>
                                <textarea
                                    id="description"
                                    rows={4}
                                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none font-medium leading-relaxed"
                                    placeholder="Briefly describe area of research or teaching specialization..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                ></textarea>
                            </div>

                            <div className="flex items-center space-x-4 p-6 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/10">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={isActive}
                                        onChange={(e) => setIsActive(e.target.checked)}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-neutral-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600 transition-colors"></div>
                                </label>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-700 dark:text-neutral-300">
                                    Account Enabled by Default
                                </span>
                            </div>

                            <div className="pt-6 flex flex-col sm:flex-row items-center justify-end gap-4">
                                <Link href="/admin/faculty" className="w-full sm:w-auto">
                                    <button
                                        type="button"
                                        className="w-full sm:px-8 py-4 rounded-2xl border border-gray-100 dark:border-white/10 text-gray-600 dark:text-neutral-400 font-bold hover:bg-gray-50 dark:hover:bg-white/5 transition-all active:scale-95"
                                    >
                                        Discard
                                    </button>
                                </Link>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full sm:px-10 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-2xl shadow-2xl shadow-gray-900/20 dark:shadow-white/10 hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            <span>Processing...</span>
                                        </>
                                    ) : (
                                        'Onboard Expert'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminFacultyInsert;
