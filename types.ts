import { ListBatchJobsResponse } from "@google/genai";
import { getDefaultSettings } from "http2";
import { threadCpuUsage } from "process";

export interface AshaWorker {
  id: string;
  name: string;
  area: string;
  createdAt: number;
}

export enum SurveyType {
  PREGNANCY = 'pregnancy',
  VACCINATION = 'vaccination'
}

export interface SurveyEntry {
  id: string;
  ashaId: string;
  type: SurveyType;
  data: PregnancySurveyData | VaccinationSurveyData; 
  timestamp: number;
  dateStr: string;
}

export interface PregnancySurveyData {
  motherName: string;
  motherAge: string;
  bloodPressure: string;
  weight: string;
  medicines: string;
  symptoms: string;
  lastCheckup: string;
  notes: string;
}

export interface VaccinationSurveyData {
  childName: string;
  parentName: string;
  childAge: string;
  vaccineName: string;
  weight: string;
  nextDueDate: string;
  notes: string;
}

export interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
}

