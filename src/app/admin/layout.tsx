'use client';

import React, { useState } from 'react';
import { UserProvider, useUser } from '@/contexts/UserContext';
import Sidebar from '@/components/layouts/Sidebar';
import { 
  Search, 
  Menu, 
  X, 
  User, 
  LogOut,
  Settings,
  ChevronDown,
  Shield,
  Sparkles,
  Moon,
  Sun
} from 'lucide-react';

function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout } = useUser();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="relative z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
          <div className="px-6 py-3 flex justify-between items-center">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden text-slate-500 hover:text-slate-700 p-2 rounded-lg hover:bg-slate-100 transition-all duration-300"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              {/* Search Bar */}
              <div className="hidden md:flex items-center bg-slate-50 rounded-lg border border-slate-200 px-4 py-2 min-w-[320px] focus-within:border-blue-400 focus-within:bg-white transition-all duration-300">
                <Search className="w-4 h-4 text-slate-400 mr-3" />
                <input
                  type="text"
                  placeholder="Search anything..."
                  className="bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none flex-1"
                />
                <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-slate-400 bg-white border border-slate-200 rounded-md">
                  ⌘K
                </kbd>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-slate-100 transition-all duration-300 group"
                >
                  <div className="relative">
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-semibold shadow-sm group-hover:scale-105 transition-transform duration-300">
                      {user?.name?.charAt(0).toUpperCase() || <User className="w-5 h-5" />}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div className="hidden md:block text-left">
                    {user ? (
                      <>
                        <p className="text-sm font-medium text-slate-800">{user.name}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Shield className="w-3 h-3" />
                          {user.role || 'Admin'}
                        </p>
                      </>
                    ) : (
                      <div className="animate-pulse">
                        <div className="h-4 w-24 bg-slate-200 rounded mb-1"></div>
                        <div className="h-3 w-16 bg-slate-200 rounded"></div>
                      </div>
                    )}
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-200 shadow-xl z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="p-3 border-b border-slate-100">
                        {user ? (
                          <>
                            <p className="text-sm font-medium text-slate-800">{user.name}</p>
                            <p className="text-xs text-slate-500">{user.email}</p>
                          </>
                        ) : (
                          <div className="animate-pulse space-y-1">
                            <div className="h-4 w-32 bg-slate-200 rounded"></div>
                            <div className="h-3 w-40 bg-slate-200 rounded"></div>
                          </div>
                        )}
                      </div>
                      {/* profile & account Settings */}

                      {/* <div className="p-2">
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-all duration-200">
                          <User className="w-4 h-4" />
                          Profile Settings
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-all duration-200">
                          <Settings className="w-4 h-4" />
                          Account Settings
                        </button>
                      </div> */}
                      
                      <div className="p-2 border-t border-slate-100">
                        <button
                          onClick={logout}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-all duration-200"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden px-6 pb-3">
            <div className="flex items-center bg-slate-50 rounded-lg border border-slate-200 px-4 py-2 focus-within:border-blue-400 transition-all duration-300">
              <Search className="w-4 h-4 text-slate-400 mr-3" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none flex-1"
              />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50">
          <div className="relative min-h-full">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none"></div>
            
            {/* Content */}
            <div className="relative z-10 ">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UserProvider>
      <AdminLayoutContent>
        {children}
      </AdminLayoutContent>
    </UserProvider>
  );
}
