import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/db';
import { APP_NAME } from '../constants';
import { ShieldPlus, ChevronRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const Login: React.FC = () => {
  const [ashaId, setAshaId] = useState('101'); // Pre-filled for MVP demo
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ashaId) return;

    setLoading(true);
    try {
      const user = await db.login(ashaId);
      if (user) {
        toast.success(`Welcome, ${user.name}`);
        if (user.id === 'admin') {
            navigate('/admin');
        } else {
            navigate('/dashboard');
        }
      } else {
        toast.error("Invalid ID. Try 101 or 102.");
      }
    } catch (error) {
      toast.error("Login failed. Check connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-teal-50 p-6 max-w-md mx-auto">
      <div className="mb-10 flex flex-col items-center animate-fade-in-up">
        <div className="bg-teal-600 p-4 rounded-full shadow-xl mb-4">
            <ShieldPlus className="w-16 h-16 text-white" />
        </div>
        <h1 className="text-3xl font-extrabold text-teal-900">{APP_NAME}</h1>
        <p className="text-teal-600 mt-2 font-medium">Digital Health Companion</p>
      </div>

      <form onSubmit={handleLogin} className="w-full bg-white p-8 rounded-2xl shadow-lg border border-teal-100">
        <label className="block text-slate-700 font-bold mb-3 text-lg">
          Enter ASHA ID
          <span className="block text-sm text-slate-400 font-normal">आशा आईडी दर्ज करें</span>
        </label>
        
        <input
          type="tel"
          value={ashaId}
          onChange={(e) => setAshaId(e.target.value)}
          placeholder="e.g. 101"
          className="w-full text-center text-3xl tracking-widest py-4 rounded-xl border-2 border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none transition-all mb-6 font-mono text-slate-800 placeholder-slate-300"
          autoFocus
        />

        <button
          type="submit"
          disabled={loading || !ashaId}
          className="w-full py-4 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg shadow-lg shadow-teal-200 transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
             <Loader2 className="animate-spin" />
          ) : (
            <>
              Login <ChevronRight />
            </>
          )}
        </button>

        <p className="text-center mt-6 text-slate-400 text-sm">
          Demo IDs: 101, 102, or 'admin'
        </p>
      </form>
    </div>
  );
};