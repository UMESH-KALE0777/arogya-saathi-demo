import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { MicButton } from '../components/MicButton';
import { db } from '../services/db';
import { PregnancySurveyData, SurveyType } from '../types';
import toast from 'react-hot-toast';
import { Save, Calendar, Activity, User, FileText, HeartPulse, Scale, Clock, Pill, Loader2, AlertCircle } from 'lucide-react';

export const PregnancySurvey: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [formData, setFormData] = useState<PregnancySurveyData>({
    motherName: '',
    motherAge: '',
    bloodPressure: '',
    weight: '',
    medicines: '',
    symptoms: '',
    lastCheckup: '',
    notes: ''
  });

  const handleChange = (field: keyof PregnancySurveyData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.motherName || !formData.motherAge) {
      toast.error("Name and Age are required");
      return;
    }
    // Show confirmation dialog instead of saving immediately
    setShowConfirmDialog(true);
  };

  const confirmSave = async () => {
    setLoading(true);
    try {
      await db.saveSurvey(formData, SurveyType.PREGNANCY);
      toast.success("Survey Saved Successfully!");
      navigate('/dashboard');
    } catch (error) {
      toast.error("Failed to save. Try again.");
      setLoading(false);
      setShowConfirmDialog(false);
    }
  };

  return (
    <Layout title="Pregnancy Survey" showBack>
      <form onSubmit={handleFormSubmit} className="space-y-6">
        
        {/* Mother Name */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
              <User className="w-5 h-5 text-teal-600" />
              Mother's Name
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">माता का नाम</div>
          </label>
          <div className="flex gap-3 items-center">
            <input
              type="text"
              value={formData.motherName}
              onChange={(e) => handleChange('motherName', e.target.value)}
              className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-teal-500 outline-none"
              placeholder="Name"
            />
            <MicButton onTranscription={(text) => handleChange('motherName', text)} />
          </div>
        </div>

        {/* Age & Weight Grouped Card */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="grid grid-cols-2 gap-5">
                {/* Age */}
                <div>
                    <label className="block mb-2">
                        <div className="font-bold text-slate-800 text-base flex items-center gap-2">
                            <Clock className="w-4 h-4 text-teal-600" />
                            Mother's Age
                        </div>
                        <div className="text-slate-500 text-xs font-medium ml-6">मां की उम्र</div>
                    </label>
                    <div className="flex gap-2 items-center">
                        <input
                            type="number"
                            value={formData.motherAge}
                            onChange={(e) => handleChange('motherAge', e.target.value)}
                            className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-teal-500 outline-none min-w-0"
                            placeholder="25"
                        />
                        <MicButton className="flex-shrink-0 w-10 h-10" onTranscription={(text) => handleChange('motherAge', text.replace(/\D/g, ''))} />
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
                    <div className="flex gap-2 items-center">
                        <input
                            type="text"
                            value={formData.weight}
                            onChange={(e) => handleChange('weight', e.target.value)}
                            className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-teal-500 outline-none min-w-0"
                            placeholder="kg"
                        />
                        <MicButton className="flex-shrink-0 w-10 h-10" onTranscription={(text) => handleChange('weight', text)} />
                    </div>
                </div>
            </div>
        </div>

        {/* BP */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
                <HeartPulse className="w-5 h-5 text-red-500" />
                Blood Pressure
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">रक्तचाप</div>
          </label>
          <div className="flex gap-3 items-center">
            <input
              type="text"
              value={formData.bloodPressure}
              onChange={(e) => handleChange('bloodPressure', e.target.value)}
              className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-teal-500 outline-none"
              placeholder="120/80"
            />
            <MicButton onTranscription={(text) => handleChange('bloodPressure', text)} />
          </div>
        </div>

        {/* Medicines */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
                <Pill className="w-5 h-5 text-purple-500" />
                Current Medicines
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">वर्तमान दवाइयां (Iron, Folic Acid)</div>
          </label>
          <div className="flex gap-3 items-start">
            <textarea
              value={formData.medicines}
              onChange={(e) => handleChange('medicines', e.target.value)}
              rows={2}
              className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-teal-500 outline-none resize-none"
              placeholder="Iron tablets, Calcium..."
            />
            <MicButton className="mt-1" onTranscription={(text) => handleChange('medicines', text)} />
          </div>
        </div>

        {/* Symptoms */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
                <Activity className="w-5 h-5 text-orange-500" />
                Symptoms
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">लक्षण / स्वास्थ्य समस्याएं</div>
          </label>
          <div className="flex gap-3 items-start">
            <textarea
              value={formData.symptoms}
              onChange={(e) => handleChange('symptoms', e.target.value)}
              rows={3}
              className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-teal-500 outline-none resize-none"
              placeholder="Fever, pain, swelling..."
            />
            <MicButton className="mt-1" onTranscription={(text) => handleChange('symptoms', text)} />
          </div>
        </div>

        {/* Last Checkup */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <label className="block mb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
                <Calendar className="w-5 h-5 text-blue-500" />
                Last Checkup Date
            </div>
            <div className="text-slate-500 font-medium text-sm ml-7">पिछली जांच की तारीख</div>
          </label>
          <input
            type="date"
            value={formData.lastCheckup}
            onChange={(e) => handleChange('lastCheckup', e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-teal-500 outline-none"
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
                className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-lg focus:ring-2 focus:ring-teal-500 outline-none resize-none"
                placeholder="Any other observations..."
            />
             <MicButton className="mt-1" onTranscription={(text) => handleChange('notes', text)} />
           </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold text-xl shadow-lg shadow-teal-200 transition-all flex items-center justify-center gap-2 sticky bottom-4"
        >
          <Save className="w-6 h-6" />
          Submit Survey
        </button>
      </form>

      {/* Confirmation Dialog Overlay */}
      {showConfirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transform scale-100 animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <AlertCircle className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Confirm Save?</h3>
              <p className="text-slate-500 mb-6 text-sm">
                Are you sure you want to save the record for <br/>
                <span className="font-bold text-slate-800 text-lg">{formData.motherName}</span>?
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
                  className="flex-1 py-3 px-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 flex items-center justify-center gap-2 transition-colors shadow-lg shadow-teal-200"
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