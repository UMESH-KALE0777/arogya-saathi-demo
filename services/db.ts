import { AshaWorker, SurveyEntry, SurveyType, PregnancySurveyData, VaccinationSurveyData } from '../types';
import { DB_KEYS } from '../constants';

// Initialize mock data if empty
const initDB = () => {
  if (!localStorage.getItem(DB_KEYS.ASHAS)) {
    const mockAshas: AshaWorker[] = [
      { id: '101', name: 'Meena Devi', area: 'Rampur Village', createdAt: Date.now() },
      { id: '102', name: 'Sunita Singh', area: 'Kishanpur Block', createdAt: Date.now() },
      { id: 'admin', name: 'Admin User', area: 'HQ', createdAt: Date.now() } // Admin backdoor
    ];
    localStorage.setItem(DB_KEYS.ASHAS, JSON.stringify(mockAshas));
  }
  if (!localStorage.getItem(DB_KEYS.SURVEYS)) {
    localStorage.setItem(DB_KEYS.SURVEYS, JSON.stringify([]));
  }
};

initDB();

export const db = {
  // ASHA Auth & Management
  login: async (ashaId: string): Promise<AshaWorker | null> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    const ashas = JSON.parse(localStorage.getItem(DB_KEYS.ASHAS) || '[]');
    const user = ashas.find((a: AshaWorker) => a.id === ashaId);
    if (user) {
      sessionStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(user));
      return user;
    }
    return null;
  },

  getCurrentUser: (): AshaWorker | null => {
    const stored = sessionStorage.getItem(DB_KEYS.CURRENT_USER);
    return stored ? JSON.parse(stored) : null;
  },

  logout: () => {
    sessionStorage.removeItem(DB_KEYS.CURRENT_USER);
  },

  createAsha: async (id: string, name: string, area: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const ashas = JSON.parse(localStorage.getItem(DB_KEYS.ASHAS) || '[]');
    if (ashas.some((a: AshaWorker) => a.id === id)) {
      throw new Error("ASHA ID already exists");
    }
    const newAsha: AshaWorker = { id, name, area, createdAt: Date.now() };
    ashas.push(newAsha);
    localStorage.setItem(DB_KEYS.ASHAS, JSON.stringify(ashas));
  },

  getAllAshas: async (): Promise<AshaWorker[]> => {
    return JSON.parse(localStorage.getItem(DB_KEYS.ASHAS) || '[]');
  },

  // Survey Operations
  saveSurvey: async (data: PregnancySurveyData | VaccinationSurveyData, type: SurveyType): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate save delay
    const user = db.getCurrentUser();
    if (!user) throw new Error("User not logged in");

    const surveys = JSON.parse(localStorage.getItem(DB_KEYS.SURVEYS) || '[]');
    const newSurvey: SurveyEntry = {
      id: Date.now().toString(),
      ashaId: user.id,
      type: type,
      data: data,
      timestamp: Date.now(),
      dateStr: new Date().toLocaleDateString()
    };
    surveys.unshift(newSurvey); // Add to top
    localStorage.setItem(DB_KEYS.SURVEYS, JSON.stringify(surveys));
  },

  getAllSurveys: async (): Promise<SurveyEntry[]> => {
    return JSON.parse(localStorage.getItem(DB_KEYS.SURVEYS) || '[]');
  }
};