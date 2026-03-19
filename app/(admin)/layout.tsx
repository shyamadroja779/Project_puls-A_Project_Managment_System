"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

// --- Icons (Lucide-style SVGs) ---
function IconDashboard({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>;
}
function IconUsers({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
}
function IconBriefcase({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>;
}
function IconFileText({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>;
}
function IconLayers({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" /><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" /><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" /></svg>;
}
function IconMenu({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>;
}
function IconX({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>;
}
function IconSearch({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;
}
function IconBell({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>;
}
function IconSettings({ className, style }: { className?: string, style?: React.CSSProperties }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.39a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>;
}
function IconMoon({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>;
}
function IconSun({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>;
}
function IconLogout({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>;
}
function IconChevronDown({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m6 9 6 6 6-6" /></svg>;
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // --- State Management ---
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [themeMode, setThemeMode] = useState<"light" | "dark">("dark");
    const [layoutMode, setLayoutMode] = useState<"sidebar" | "navbar">("sidebar");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
    const pathname = usePathname();
    const router = useRouter();

    // --- Persist Settings ---
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch("/api/auth/me");
                if (res.ok) {
                    const data = await res.json();
                    setUser(data);
                }
            } catch (error) {
                console.error("Failed to fetch user:", error);
            }
        };

        fetchUser();

        const storedTheme = localStorage.getItem("projectplus-theme") as "light" | "dark";
        const storedLayout = localStorage.getItem("projectplus-layout") as "sidebar" | "navbar";
        if (storedTheme) setThemeMode(storedTheme);
        if (storedLayout) setLayoutMode(storedLayout);
    }, []);

    const updateTheme = (mode: "light" | "dark") => {
        setThemeMode(mode);
        localStorage.setItem("projectplus-theme", mode);
        // Toggle 'dark' class on HTML or Body for global context if needed
        if (mode === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    const updateLayout = (mode: "sidebar" | "navbar") => {
        setLayoutMode(mode);
        localStorage.setItem("projectplus-layout", mode);
    };

    const handleLogout = async () => {
        try {
            const response = await fetch("/api/logout", {
                method: "POST",
            });
            // Always clear local storage and redirect even if response is not ok
            // because we want the user to be logged out in the UI immediately
            localStorage.removeItem("role");
            router.push("/login");
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    // --- Theme Config ---
    const isDark = themeMode === "dark";
    const colors = {
        bg: isDark ? "bg-neutral-950" : "bg-gray-50",
        text: isDark ? "text-neutral-100" : "text-gray-900",
        sidebar: isDark ? "bg-neutral-900 border-white/5" : "bg-white border-gray-200",
        header: isDark ? "bg-neutral-950/80 border-white/5" : "bg-white/80 border-gray-200",
        hover: isDark ? "hover:bg-white/5 hover:text-white" : "hover:bg-gray-100 hover:text-gray-900",
        active: isDark ? "bg-indigo-600/10 text-indigo-300 border-indigo-500/20" : "bg-blue-50 text-blue-600 border-blue-100",
        input: isDark ? "bg-neutral-900 focus:bg-neutral-800 border-white/5 text-neutral-200" : "bg-gray-100 focus:bg-white border-transparent text-gray-900",
        settingsDrawer: isDark ? "bg-neutral-900 border-l border-white/5" : "bg-white border-l border-gray-200 shadow-xl",
    };

    const navItems = [
        { name: "Dashboard", href: "/admin/dashboard", icon: IconDashboard },
        { name: "Students", href: "/admin/student", icon: IconUsers },
        { name: "Faculty", href: "/admin/faculty", icon: IconBriefcase },
        { name: "Project Types", href: "/admin/projecttype", icon: IconFileText },
        { name: "Project Groups", href: "/admin/projectgroup", icon: IconLayers },
        // { name: "Project Meetings", href: "/admin/project-meeting", icon: IconUsers },
    ];

    // --- Components ---

    const NavLink = ({ item, isMobile = false }: { item: any, isMobile?: boolean }) => {
        const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
        return (
            <Link
                href={item.href}
                onClick={() => isMobile && setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden border border-transparent ${isActive
                    ? `${colors.active} font-medium shadow-sm`
                    : `text-gray-500 ${isDark ? 'hover:text-neutral-200' : 'hover:text-gray-800'} hover:bg-black/5 dark:hover:bg-white/5`
                    }`}
            >
                <item.icon className={`w-5 h-5 transition-colors ${isActive ? "text-indigo-500" : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"}`} />
                <span>{item.name}</span>
            </Link>
        );
    };

    return (
        <div className={`flex h-screen ${colors.bg} ${colors.text} font-sans overflow-hidden transition-colors duration-300`}>

            {/* Mobile Sidebar Backdrop */}
            {isSidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR LAYOUT: Left Navigation */}
            {(layoutMode === "sidebar" || isSidebarOpen) && (
                <aside
                    className={`fixed lg:static inset-y-0 left-0 z-50 w-72 ${colors.sidebar} border-r transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                        } ${layoutMode === "navbar" ? "lg:hidden" : ""}`}
                >
                    <div className="h-full flex flex-col">
                        <div className={`h-20 flex items-center justify-between px-6 border-b ${isDark ? 'border-white/5' : 'border-gray-100'} mx-2`}>
                            <Link href="/admin/dashboard" className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-lg bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/20 text-white">
                                    P
                                </div>
                                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
                                    Project_Plus
                                </span>
                            </Link>
                            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden opacity-50 hover:opacity-100">
                                <IconX />
                            </button>
                        </div>

                        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                            {navItems.map((item) => (
                                <NavLink key={item.href} item={item} isMobile={true} />
                            ))}
                        </nav>

                        <div className={`p-4 border-t ${isDark ? 'border-white/5' : 'border-gray-100'} mx-2`}>
                            <button className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all text-left group ${colors.hover}`}>
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md">
                                    {user?.name?.slice(0, 2).toUpperCase() || "AD"}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold truncate">{user?.name || "Administrator"}</p>
                                    <p className="text-xs opacity-60 truncate">{user?.email || "admin@college.edu"}</p>
                                </div>
                            </button>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => setIsSettingsOpen(true)}
                                    className={`flex items-center justify-center p-2.5 rounded-xl transition-all border ${isDark ? 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10' : 'bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100'}`}
                                    title="Settings"
                                >
                                    <IconSettings className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all border ${isDark ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20' : 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100'}`}
                                >
                                    <IconLogout className="w-4 h-4" />
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </aside>
            )}

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex flex-col h-full min-w-0 relative">

                {/* Background Glow (Dark Mode Only) */}
                {isDark && (
                    <div className="absolute top-0 left-0 w-full h-[500px] bg-indigo-900/10 blur-[120px] pointer-events-none rounded-full -translate-y-1/2"></div>
                )}

                {/* Header - Hidden on desktop in Sidebar Mode */}
                <header className={`h-20 ${colors.header} backdrop-blur-xl border-b flex items-center justify-between px-6 lg:px-10 z-30 sticky top-0 transition-all duration-300 ${layoutMode === 'sidebar' ? 'lg:hidden' : ''}`}>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className={`lg:hidden p-2 -ml-2 rounded-lg transition-colors ${colors.hover}`}
                        >
                            <IconMenu />
                        </button>

                        {/* Title or Breadcrumb */}
                        <h2 className="text-lg lg:text-xl font-bold tracking-tight hidden sm:block">
                            {navItems.find((item) => item.href === pathname)?.name || "Dashboard"}
                        </h2>

                        {/* NAVBAR LAYOUT: Top Links */}
                        {layoutMode === "navbar" && (
                            <nav className="hidden lg:flex items-center gap-1 ml-8">
                                {navItems.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-indigo-500 text-white shadow-md" : "text-gray-500 hover:text-indigo-500"}`}
                                        >
                                            {item.name}
                                        </Link>
                                    )
                                })}
                            </nav>
                        )}
                    </div>

                    <div className="flex items-center gap-3 lg:gap-6">


                        <button className={`p-2 rounded-full transition-colors ${colors.hover}`} onClick={() => setIsSettingsOpen(true)}>
                            <IconSettings className="w-5 h-5 animate-spin-slow" style={{ animationDuration: '10s' }} />
                        </button>

                        {/* Profile Dropdown (Only in Navbar layout) */}
                        {layoutMode === "navbar" && (
                            <div className="relative">
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className={`flex items-center gap-3 p-1 rounded-full transition-all border ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-gray-100 border-gray-200 hover:bg-gray-200'}`}
                                >
                                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-sm">
                                        {user?.name?.slice(0, 2).toUpperCase() || "AD"}
                                    </div>
                                    <div className="hidden md:block pr-2 text-left">
                                        <p className="text-xs font-bold leading-none">{user?.name || "Admin"}</p>
                                        <p className="text-[10px] opacity-60 font-medium">{user?.role || "Administrator"}</p>
                                    </div>
                                    <IconChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {isProfileOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                                        <div className={`absolute right-0 mt-3 w-64 rounded-2xl shadow-2xl border z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 ${isDark ? 'bg-neutral-900 border-white/10' : 'bg-white border-gray-100'}`}>
                                            <div className="p-5 border-b border-inherit bg-indigo-500/5">
                                                <p className="text-sm font-black tracking-tight">{user?.name || "Administrator"}</p>
                                                <p className="text-xs opacity-60 font-medium truncate">{user?.email || "admin@projectplus.edu"}</p>
                                            </div>
                                            <div className="p-2">
                                                <button
                                                    onClick={handleLogout}
                                                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold transition-all text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10`}
                                                >
                                                    <IconLogout className="w-5 h-5" />
                                                    Sign Out
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 relative flex flex-col z-10 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                    <div className="flex-1 max-w-7xl mx-auto w-full space-y-6">
                        {children}
                    </div>

                    <footer className={`mt-12 border-t ${isDark ? 'border-white/5' : 'border-gray-200'} py-8`}>
                        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-sm opacity-60">
                            <p>&copy; {new Date().getFullYear()} Project_Plus Admin Panel.</p>
                            <div className="flex gap-6 mt-4 md:mt-0">
                                <Link href="#" className="hover:text-indigo-500 transition-colors">Privacy</Link>
                                <Link href="#" className="hover:text-indigo-500 transition-colors">Terms</Link>
                            </div>
                        </div>
                    </footer>
                </main>
            </div>

            {/* SETTINGS DRAWER */}
            {isSettingsOpen && (
                <>
                    <div
                        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsSettingsOpen(false)}
                    />
                    <div className={`fixed inset-y-0 right-0 z-[70] w-80 ${colors.settingsDrawer} shadow-2xl transform transition-transform duration-300 p-6 flex flex-col`}>
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold">Settings</h3>
                            <button onClick={() => setIsSettingsOpen(false)}><IconX /></button>
                        </div>

                        <div className="space-y-8 flex-1">
                            {/* Theme Toggle */}
                            <div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider opacity-50 mb-4">Appearance</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => updateTheme('light')}
                                        className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${themeMode === 'light' ? 'border-indigo-500 bg-indigo-500/10 text-indigo-500' : 'border-transparent bg-black/5 dark:bg-white/5 hover:bg-black/10'}`}
                                    >
                                        <IconSun className="w-6 h-6" />
                                        <span className="text-sm font-medium">Light</span>
                                    </button>
                                    <button
                                        onClick={() => updateTheme('dark')}
                                        className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${themeMode === 'dark' ? 'border-indigo-500 bg-indigo-500/10 text-indigo-500' : 'border-transparent bg-black/5 dark:bg-white/5 hover:bg-black/10'}`}
                                    >
                                        <IconMoon className="w-6 h-6" />
                                        <span className="text-sm font-medium">Dark</span>
                                    </button>
                                </div>
                            </div>

                            {/* Layout Toggle */}
                            <div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider opacity-50 mb-4">Navigation Layout</h4>
                                <div className="grid grid-cols-1 gap-3">
                                    <button
                                        onClick={() => updateLayout('sidebar')}
                                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${layoutMode === 'sidebar' ? 'border-indigo-500 bg-indigo-500/10 text-indigo-500' : 'border-transparent bg-black/5 dark:bg-white/5'}`}
                                    >
                                        <div className="w-8 h-6 border-2 border-current rounded flex overflow-hidden opacity-80">
                                            <div className="w-2 bg-current h-full"></div>
                                        </div>
                                        <span className="text-sm font-medium">Sidebar Navigation</span>
                                    </button>
                                    <button
                                        onClick={() => updateLayout('navbar')}
                                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${layoutMode === 'navbar' ? 'border-indigo-500 bg-indigo-500/10 text-indigo-500' : 'border-transparent bg-black/5 dark:bg-white/5'}`}
                                    >
                                        <div className="w-8 h-6 border-2 border-current rounded flex flex-col overflow-hidden opacity-80">
                                            <div className="w-full bg-current h-2"></div>
                                        </div>
                                        <span className="text-sm font-medium">Top Navigation</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto pt-6 border-t border-dashed border-gray-500/20 text-center">
                            <p className="text-xs opacity-40">Project_Plus Admin v2.0</p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
