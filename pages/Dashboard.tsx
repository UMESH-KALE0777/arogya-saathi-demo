import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SURVEY_CATEGORIES } from '../constants';
import { db } from '../services/db';
import toast from 'react-hot-toast';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = db.getCurrentUser();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  const handleCardClick = (path: string, title: string) => {
    if (path === '#') {
      toast(`${title} coming soon!`, {
        icon: '🚧',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
      return;
    }
    navigate(path);
  };

  if (!user) return null;

  return (
    <Layout title="Dashboard" showLogout>
      <div className="grid grid-cols-2 gap-4 mt-2">
        {SURVEY_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = cat.path !== '#';
          return (
            <button
              key={cat.id}
              onClick={() => handleCardClick(cat.path, cat.title)}
              className={`
                aspect-square flex flex-col items-center justify-center p-4 rounded-3xl border-2 shadow-sm transition-all duration-200
                ${cat.color} 
                ${isActive ? 'hover:shadow-lg active:scale-95' : 'opacity-60 grayscale cursor-not-allowed'}
              `}
            >
              <Icon className="w-12 h-12 mb-3 stroke-2" />
              <span className="font-bold text-lg leading-tight text-center block">{cat.title}</span>
              <span className="text-sm opacity-80 font-medium">{cat.hindiTitle}</span>
            </button>
          );
        })}
      </div>
      
      <div className="mt-8 bg-blue-50 p-5 rounded-2xl border border-blue-100 shadow-sm">
        <h3 className="font-bold text-blue-800 mb-1 text-sm uppercase tracking-wide">Assigned Area</h3>
        <p className="text-blue-700 text-xl font-medium">{user.area}</p>
      </div>
    </Layout>
  );
};