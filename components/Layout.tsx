import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, ShieldPlus } from 'lucide-react';
import { db } from '../services/db';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  showBack?: boolean;
  showLogout?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, title, showBack = false, showLogout = false }) => {
  const navigate = useNavigate();
  const user = db.getCurrentUser();

  const handleLogout = () => {
    db.logout();
    navigate('/login');
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative shadow-2xl shadow-slate-200 overflow-hidden">
      {/* Header */}
      <header className="bg-teal-700 text-white p-4 sticky top-0 z-10 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {showBack && (
              <button 
                onClick={() => navigate(-1)} 
                className="p-1 hover:bg-teal-600 rounded-full transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
            )}
            {!showBack && <ShieldPlus className="w-7 h-7" />}
            
            <div className="flex flex-col">
                <h1 className="text-xl font-bold leading-tight">{title}</h1>
                {user && <span className="text-xs text-teal-200">{user.name}</span>}
            </div>
          </div>

          {showLogout && (
            <button 
              onClick={handleLogout}
              className="p-2 hover:bg-teal-600 rounded-lg transition-colors flex flex-col items-center"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="p-4 pb-24">
        {children}
      </main>
    </div>
  );
};