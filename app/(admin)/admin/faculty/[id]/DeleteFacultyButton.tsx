"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteFacultyButton({ facultyId, facultyName, isActive }: { facultyId: number; facultyName: string; isActive: boolean }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleDelete() {
        const message = isActive
            ? `Are you sure you want to deactivate ${facultyName}? They will no longer be able to log in.`
            : `Are you sure you want to PERMANENTLY delete ${facultyName}? This action cannot be undone.`;

        if (!confirm(message)) {
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`/api/admin/faculty/${facultyId}`, {
                method: "DELETE",
            });

            if (res.ok) {
                const data = await res.json();
                alert(data.message || "Success");
                router.push("/admin/faculty");
                router.refresh();
            } else {
                const data = await res.json();
                alert(data.error || "Failed to delete faculty");
            }
        } catch (error) {
            console.error("Delete error:", error);
            alert("An error occurred while deleting the faculty profile.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            onClick={handleDelete}
            disabled={loading}
            className={`group p-3 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 border border-red-100 dark:border-red-500/20 hover:border-red-200 dark:hover:border-red-500/40 rounded-full transition-all duration-300 backdrop-blur-sm flex items-center justify-center shadow-sm ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
            title="Delete Faculty"
        >
            {loading ? (
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:scale-110"
                >
                    <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    <line x1="10" y1="11" x2="10" y2="17" />
                    <line x1="14" y1="11" x2="14" y2="17" />
                </svg>
            )}
        </button>
    );
}
