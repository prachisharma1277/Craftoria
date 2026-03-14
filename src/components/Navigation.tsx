import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Palette, Home, Upload, Megaphone, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Navigation = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/upload', label: 'Studio', icon: Upload }, // Rebranded 'Upload' to 'Studio'
    { path: '/marketing', label: 'Growth', icon: Megaphone }, // Rebranded 'Marketing' to 'Growth'
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-stone-200 dark:border-slate-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-emerald-700 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <Palette className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
              Craft<span className="text-emerald-600">oria</span>
            </span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map(({ path, label, icon: Icon }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`relative flex items-center space-x-2 px-4 py-2 text-sm font-bold transition-all duration-200 group ${
                    isActive
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-500'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'scale-110' : 'group-hover:scale-110'} transition-transform`} />
                  <span>{label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-600 rounded-full" />
                  )}
                </Link>
              );
            })}
            
            {/* Divider */}
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2" />
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-600 transition-all duration-300 border border-transparent hover:border-emerald-100 dark:hover:border-emerald-800"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="h-5 w-5 animate-pulse" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;