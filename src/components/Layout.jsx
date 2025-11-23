import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, Settings } from 'lucide-react';

const Layout = ({ children }) => {
    const location = useLocation();

    const navItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/transactions', icon: List, label: 'Transações' },
        { path: '/add', icon: PlusCircle, label: 'Nova' },
        // { path: '/settings', icon: Settings, label: 'Config' },
    ];

    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Sidebar / Mobile Bottom Nav */}
            <nav className="glass-panel fixed bottom-4 left-4 right-4 md:static md:h-screen md:w-64 md:rounded-none md:border-none md:bg-transparent md:flex md:flex-col md:p-6 z-50 flex justify-around items-center md:justify-start md:items-stretch">
                <div className="hidden md:block text-2xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                    Finance.ai
                </div>

                <div className="flex md:flex-col w-full justify-around md:justify-start gap-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex flex-col md:flex-row items-center md:gap-3 p-3 rounded-xl transition-all ${isActive
                                        ? 'bg-white/10 text-white shadow-lg'
                                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                                    }`}
                            >
                                <Icon size={24} />
                                <span className="text-xs md:text-base font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 overflow-y-auto">
                <div className="max-w-5xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
