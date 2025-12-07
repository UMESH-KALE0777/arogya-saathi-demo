import { 
  Baby, 
  Syringe, 
  UserCheck, 
  Apple, 
  Home, 
  Stethoscope,
  FileSpreadsheet,
  Users
} from 'lucide-react';

export const APP_NAME = "Arogya-Saathi";

// Simulating database keys
export const DB_KEYS = {
  ASHAS: 'arogya_ashas',
  SURVEYS: 'arogya_surveys',
  CURRENT_USER: 'arogya_current_user'
};

export const SURVEY_CATEGORIES = [
  {
    id: 'pregnancy',
    title: 'Pregnancy Care',
    hindiTitle: 'गर्भावस्था देखभाल',
    icon: Baby,
    color: 'bg-pink-100 text-pink-700 border-pink-200',
    path: '/survey/pregnancy'
  },
  {
    id: 'vaccination',
    title: 'Child Care',
    hindiTitle: 'बाल देखभाल',
    icon: Syringe,
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    path: '/survey/vaccination'
  }
];

export const ADMIN_MENU = [
  {
    id: 'users',
    title: 'ASHA Workers',
    icon: Users,
    color: 'bg-slate-100 text-slate-700'
  },
  {
    id: 'export',
    title: 'Download Data',
    icon: FileSpreadsheet,
    color: 'bg-emerald-100 text-emerald-700'
  }
];