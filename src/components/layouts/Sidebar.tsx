'use client';



import React from 'react';

import Link from 'next/link';

import { usePathname } from 'next/navigation';

import { useUser } from '@/contexts/UserContext';

import { 

  LayoutDashboard, 

  FolderTree, 

  Package, 

  LogOut,

  ChevronLeft,

  Users,

  Shield

} from 'lucide-react';



interface SidebarProps {

  isOpen: boolean;

  onToggle: () => void;

}



interface MenuItem {

  path: string;

  label: string;

  icon: React.ReactNode;

}



const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {

  const pathname = usePathname();

  const { user, logout } = useUser();

  

  const menuItems: MenuItem[] = [

    { path: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },

    { path: '/admin/categories', label: 'Categories', icon: <FolderTree className="w-5 h-5" /> },

    { path: '/admin/items', label: 'Items', icon: <Package className="w-5 h-5" /> },

  ];



  const bottomMenuItems: MenuItem[] = [];



  const isActive = (path: string) => {

    return pathname === path || pathname?.startsWith(path + '/');

  };



  return (

    <>

      {/* Mobile Overlay */}

      {isOpen && (

        <div 

          className="fixed inset-0 bg-black/50 z-20 lg:hidden"

          onClick={onToggle}

        />

      )}



      {/* Sidebar */}

      <aside className={`



        fixed lg:relative z-30



        w-72 bg-white border-r border-slate-200



        transform transition-transform duration-300 ease-in-out



        h-full overflow-y-auto shadow-lg



        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}



      `}>

        {/* Logo Section */}

        <div className="sticky top-0 bg-white border-b border-slate-100 z-10">

          <div className="p-6">

            <div className="flex justify-between items-center">

              <div>

                <h4 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">

                  Admin Panel

                </h4>

                <p className="text-xs text-slate-400 mt-1">MANHATTAN Wholesale</p>

              </div>

              <button 

                onClick={onToggle} 

                className="lg:hidden p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"

              >

                <ChevronLeft className="w-5 h-5" />

              </button>

            </div>

          </div>

        </div>



        {/* Navigation Menu */}

        <nav className="p-4 ">

          {/* Main Menu */}

          <div className="space-y-0 h-[58vh]">

            <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">

              Main Menu

            </p>

            {menuItems.map((item) => (

              <Link

                key={item.path}

                href={item.path}

                className={`



                  flex items-center gap-3 mt-5 px-4 py-2.5 rounded-lg



                  transition-all duration-200 group



                  ${isActive(item.path) 

                    ? 'bg-blue-50 text-blue-600' 

                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}



                `}

              >

                <span className={`transition-transform duration-200 group-hover:scale-110 ${isActive(item.path) ? 'text-blue-600' : 'text-slate-400'}`}>

                  {item.icon}

                </span>

                <span className="font-medium text-sm">{item.label}</span>

                {isActive(item.path) && (

                  <div className="ml-auto w-1.5 h-6 bg-blue-600 rounded-full"></div>

                )}

              </Link>

            ))}

          </div>



          {/* Logout Button */}

          <div className="  border-t border-slate-100">

            <button

              onClick={logout}

              className="w-full flex items-center mt-2 gap-3 px-4 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200 group"

            >

              <LogOut className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />

              <span className="font-medium text-sm">Logout</span>

            </button>

          </div>



          {/* User Profile Section */}

          <div className="pt-4 mt-2 border-t border-slate-100">

            <div className="bg-slate-50 rounded-xl p-4">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-semibold shadow-sm">

                  {user?.name?.charAt(0).toUpperCase() || 'A'}

                </div>

                <div className="flex-1 min-w-0">

                  {user ? (

                    <>

                      <p className="text-sm font-semibold text-slate-800 truncate">{user.role}</p>

                      <p className="text-xs text-slate-500 truncate">{user.email}</p>

                    </>

                  ) : (

                    <div className="animate-pulse space-y-1">

                      <div className="h-4 w-24 bg-slate-200 rounded"></div>

                      <div className="h-3 w-32 bg-slate-200 rounded"></div>

                    </div>

                  )}

                </div>

              </div>

            </div>



          </div>



        </nav>



      </aside>



    </>



  );



};







export default Sidebar;