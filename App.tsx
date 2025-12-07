import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { PregnancySurvey } from './pages/PregnancySurvey';
import { VaccinationSurvey } from './pages/VaccinationSurvey';
import { AdminPanel } from './pages/AdminPanel';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/survey/pregnancy" element={<PregnancySurvey />} />
          <Route path="/survey/vaccination" element={<VaccinationSurvey />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </HashRouter>
      <Toaster position="bottom-center" toastOptions={{
        style: {
          background: '#333',
          color: '#fff',
          fontSize: '1.1rem',
          padding: '16px',
          borderRadius: '12px',
        }
      }} />
    </div>
  );
};

export default App;