import React from 'react';
import { Home, Eye, ShoppingCart, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/preview', icon: Eye, label: 'Preview' },
    { path: '/sales', icon: ShoppingCart, label: 'Sales' },
  ];

  return (
    <div className="h-screen w-64 bg-[#161b33] text-white fixed left-0 top-0 flex flex-col">
      <div className="p-4 text-xl font-bold border-b border-[#474973]">
        <div className="navbar-logo">
          <img
            src="/images/logo.png"
            alt="Eternal Legacy"
          />

        </div>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 p-3 rounded-lg mb-2 transition-colors ${isActive
                  ? 'bg-[#474973] text-white'
                  : 'hover:bg-[#0d0c1d]'
                }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        onClick={logout}
        className="p-4 flex items-center space-x-3 border-t border-[#474973] hover:bg-[#0d0c1d] transition-colors"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
}