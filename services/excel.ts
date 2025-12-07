import * as XLSX from 'xlsx';
import { SurveyEntry, SurveyType, PregnancySurveyData, VaccinationSurveyData } from '../types';

export const exportToExcel = (surveys: SurveyEntry[], ashas: any[]) => {
  const dataToExport = surveys.map(s => {
    // Find ASHA name
    const asha = ashas.find(a => a.id === s.ashaId);
    
    const baseData = {
      "Date": s.dateStr,
      "ASHA ID": s.ashaId,
      "ASHA Name": asha ? asha.name : 'Unknown',
      "ASHA Area": asha ? asha.area : 'Unknown',
      "Survey Type": s.type.toUpperCase(),
      "Notes": 'notes' in s.data ? s.data.notes : ''
    };

    if (s.type === SurveyType.PREGNANCY) {
      const data = s.data as PregnancySurveyData;
      return {
        ...baseData,
        "Patient Name": data.motherName,
        "Age": data.motherAge,
        "Parent Name": "N/A",
        "Blood Pressure": data.bloodPressure,
        "Weight (kg)": data.weight,
        "Current Medicines": data.medicines,
        "Symptoms": data.symptoms,
        "Vaccine": "N/A",
        "Next Due Date": "N/A",
        "Last Checkup": data.lastCheckup,
      };
    } else if (s.type === SurveyType.VACCINATION) {
      const data = s.data as VaccinationSurveyData;
      return {
        ...baseData,
        "Patient Name": data.childName,
        "Age": data.childAge,
        "Parent Name": data.parentName,
        "Blood Pressure": "N/A",
        "Weight (kg)": data.weight,
        "Current Medicines": "N/A",
        "Symptoms": "N/A",
        "Vaccine": data.vaccineName,
        "Next Due Date": data.nextDueDate,
        "Last Checkup": "N/A",
      };
    }
    
    return baseData;
  });

  const worksheet = XLSX.utils.json_to_sheet(dataToExport);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Surveys");

  // Generate file name with date
  const date = new Date().toISOString().split('T')[0];
  XLSX.writeFile(workbook, `Arogya_Data_${date}.xlsx`);
};