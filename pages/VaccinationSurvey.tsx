import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { MicButton } from '../components/MicButton';
import { db } from '../services/db';
import { VaccinationSurveyData, SurveyType } from '../types';
import toast from 'react-hot-toast';
import { Save, Calendar, User, FileText, Scale, Clock, Syringe, Baby, Users, Loader2, AlertCircle } from 'lucide-react';

export const VaccinationSurvey: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [formData, setFormData] = useState<VaccinationSurveyData>({
    childName: '',
    parentName: '',
    childAge: '',
    vaccineName: '',
    weight: '',
    nextDueDate: '',
    notes: ''
  });

  const handleChange = (field: keyof VaccinationSurveyData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.childName || !formData.vaccineName) {
      toast.error("Child Name and Vaccine are required");
      return;
    }
    setShowConfirmDialog(true);
  };

  const confirmSave = async () => {
    setLoading(true);
    try {
      await db.saveSurvey(formData, SurveyType.VACCINATION);
      toast.success("Vaccination Record Saved!");
      navigate('/dashboard');
    } catch (error) {
      toast.error("Failed to save. Try again.");
      setLoading(false);
      setShowConfirmDialog(false);
    }
  };

  return (
    <Layout title="Vaccination Survey" showBack>
      <form onSubmit={handleFormSubmit} className="space-y-6">
        
        {/* Child Name */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
              <Baby className="w-5 h-5 text-blue-600" />
              Child's Name
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">बच्चे का नाम</div>
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={formData.childName}
              onChange={(e) => handleChange('childName', e.target.value)}
              className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Child's Name"
            />
            <MicButton onTranscription={(text) => handleChange('childName', text)} />
          </div>
        </div>

        {/* Parent Name */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
              <Users className="w-5 h-5 text-teal-600" />
              Parent's Name
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">माता-पिता का नाम</div>
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={formData.parentName}
              onChange={(e) => handleChange('parentName', e.target.value)}
              className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Parent Name"
            />
            <MicButton onTranscription={(text) => handleChange('parentName', text)} />
          </div>
        </div>

        {/* Age & Weight Grouped Card */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="grid grid-cols-2 gap-5">
                {/* Age */}
                <div>
                    <label className="block mb-2">
                        <div className="font-bold text-slate-800 text-base flex items-center gap-2">
                            <Clock className="w-4 h-4 text-orange-500" />
                            Child Age
                        </div>
                        <div className="text-slate-500 text-xs font-medium ml-6">बच्चे की उम्र (Months)</div>
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={formData.childAge}
                            onChange={(e) => handleChange('childAge', e.target.value)}
                            className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 outline-none min-w-0"
                            placeholder="Months"
                        />
                        <MicButton className="flex-shrink-0 w-10 h-10" onTranscription={(text) => handleChange('childAge', text.replace(/\D/g, ''))} />
                    </div>
                </div>

                {/* Weight */}
                <div>
                    <label className="block mb-2">
                        <div className="font-bold text-slate-800 text-base flex items-center gap-2">
                            <Scale className="w-4 h-4 text-teal-600" />
                            Weight
                        </div>
                        <div className="text-slate-500 text-xs font-medium ml-6">वजन (kg)</div>
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={formData.weight}
                            onChange={(e) => handleChange('weight', e.target.value)}
                            className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 outline-none min-w-0"
                            placeholder="kg"
                        />
                        <MicButton className="flex-shrink-0 w-10 h-10" onTranscription={(text) => handleChange('weight', text)} />
                    </div>
                </div>
            </div>
        </div>

        {/* Vaccine Name */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
                <Syringe className="w-5 h-5 text-purple-500" />
                Vaccine Name
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">टीका का नाम (e.g., BCG, Polio)</div>
          </label>
          <div className="flex gap-3 items-start">
            <input
              type="text"
              value={formData.vaccineName}
              onChange={(e) => handleChange('vaccineName', e.target.value)}
              className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="BCG, OPV..."
            />
            <MicButton onTranscription={(text) => handleChange('vaccineName', text)} />
          </div>
        </div>

        {/* Next Due Date */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
                <Calendar className="w-5 h-5 text-red-500" />
                Next Vaccine Due Date
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">अगले टीके की तारीख</div>
          </label>
          <input
            type="date"
            value={formData.nextDueDate}
            onChange={(e) => handleChange('nextDueDate', e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

         {/* Notes */}
         <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
                <FileText className="w-5 h-5 text-gray-500" />
                Notes (Optional)
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">अन्य विवरण / टिप्पणियाँ</div>
          </label>
           <div className="flex gap-3 items-start">
            <textarea
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                rows={2}
                className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Any other observations..."
            />
             <MicButton onTranscription={(text) => handleChange('notes', text)} />
           </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold text-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 sticky bottom-4"
        >
          <Save className="w-6 h-6" />
          Submit Record
        </button>
      </form>

      {/* Confirmation Dialog Overlay */}
      {showConfirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transform scale-100 animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <AlertCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Confirm Save?</h3>
              <p className="text-slate-500 mb-6 text-sm">
                Are you sure you want to save the vaccination record for <br/>
                <span className="font-bold text-slate-800 text-lg">{formData.childName}</span>?
              </p>
              
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmDialog(false)}
                  disabled={loading}
                  className="flex-1 py-3 px-4 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={confirmSave}
                  disabled={loading}
                  className="flex-1 py-3 px-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-200"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin w-5 h-5"/>
                      Saving...
                    </>
                  ) : (
                    'Yes, Save'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};