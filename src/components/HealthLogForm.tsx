// This is the interactive form for patients to log their daily health data.
'use client';

// By explicitly importing 'React', we ensure TypeScript correctly understands the JSX syntax (div, form, etc.)
// THIS LINE IS THE FIX.
import React, { useState, FormEvent } from 'react';

// This is the prop our component will accept. It's a function that
// tells the dashboard to refresh the list of logs after a new one is saved.
type HealthLogFormProps = {
  onLogSaved: () => void;
};

// This is the single, correct definition of our component.
const HealthLogForm = ({ onLogSaved }: HealthLogFormProps) => {
  // State to hold all the form's data.
  const [formData, setFormData] = useState({
    bloodPressureSystolic: '',
    bloodPressureDiastolic: '',
    heartRate: '',
    bodyTemperature: '',
    bloodSugar: '',
    symptoms: '',
    notes: '',
  });

  // State to manage user feedback messages.
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // This function updates the state as the user types in any field.
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prevState => ({ ...prevState, [e.target.name]: e.target.value }));
  };

  // This function runs when the user submits the form.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Send the form data to our secure backend API.
      const response = await fetch('/api/health-records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save health log.');
      }

      setSuccess('Your health log has been saved successfully!');
      // Clear the form for the next entry.
      setFormData({
        bloodPressureSystolic: '', bloodPressureDiastolic: '', heartRate: '',
        bodyTemperature: '', bloodSugar: '', symptoms: '', notes: '',
      });
      // Tell the dashboard to refresh the list.
      onLogSaved();

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // The JSX for the visual part of the form.
  return (
    <div className="bg-white shadow rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Log Your Daily Vitals</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1 md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Blood Pressure (Systolic / Diastolic)</label>
            <div className="flex items-center space-x-2 mt-1">
              <input type="number" name="bloodPressureSystolic" value={formData.bloodPressureSystolic} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., 120" />
              <span className="text-gray-500">/</span>
              <input type="number" name="bloodPressureDiastolic" value={formData.bloodPressureDiastolic} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., 80" />
            </div>
          </div>
          <div>
            <label htmlFor="heartRate" className="block text-sm font-medium text-gray-700">Heart Rate (bpm)</label>
            <input id="heartRate" name="heartRate" type="number" value={formData.heartRate} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., 72" />
          </div>
          <div>
            <label htmlFor="bodyTemperature" className="block text-sm font-medium text-gray-700">Body Temperature (°F)</label>
            <input id="bodyTemperature" name="bodyTemperature" type="number" step="0.1" value={formData.bodyTemperature} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., 98.6" />
          </div>
          <div>
            <label htmlFor="bloodSugar" className="block text-sm font-medium text-gray-700">Blood Sugar (mg/dL)</label>
            <input id="bloodSugar" name="bloodSugar" type="number" value={formData.bloodSugar} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., 90" />
          </div>
          <div>
            <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700">Symptoms</label>
            <input id="symptoms" name="symptoms" type="text" value={formData.symptoms} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., Headache, fatigue" />
          </div>
        </div>
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Additional Notes</label>
          <textarea id="notes" name="notes" rows={3} value={formData.notes} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Any additional information..."></textarea>
        </div>
        
        {error && <div className="text-sm text-center font-medium text-red-600 p-3 bg-red-50 rounded-md">{error}</div>}
        {success && <div className="text-sm text-center font-medium text-green-600 p-3 bg-green-50 rounded-md">{success}</div>}
        
        <div>
          <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed">
            {isLoading ? 'Saving...' : 'Save Log'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HealthLogForm;