// This is the premium UI component for a patient to link their account to a doctor.
'use client';

import React, { useState, useEffect, FormEvent } from 'react';
import { Link2, CheckCircle, AlertCircle } from 'lucide-react'; // Premium icons

// Define the shape of our Doctor data.
type Doctor = {
  id: string;
  firstName: string;
  lastName: string;
};

const DoctorLink = () => {
  // State for the list of doctors, the selected doctor, and UI feedback.
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch the list of available doctors when the component loads.
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch('/api/doctors');
        if (!response.ok) throw new Error('Could not fetch doctor list.');
        const data = await response.json();
        setDoctors(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  // Handle the form submission when the user clicks "Link Account".
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedDoctorId) {
      setError('Please select a doctor from the list.');
      return;
    }
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('/api/patients', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorId: selectedDoctorId }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to link account.');
      }
      
      setSuccess('Successfully linked your account to your doctor!');

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render a loading state while fetching doctors.
  if (isLoading) {
    return <div className="text-center p-8">Loading doctor directory...</div>;
  }

  return (
    <div className="bg-white shadow rounded-lg p-8">
      <div className="flex items-center space-x-3 mb-6">
        <Link2 className="h-8 w-8 text-indigo-600" />
        <h2 className="text-2xl font-semibold text-gray-800">Link to Your Doctor</h2>
      </div>
      <p className="text-sm text-gray-600 mb-6">
        Select your doctor from the list below to allow them to view your health logs.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="doctor-select" className="sr-only">Select a Doctor</label>
          <select
            id="doctor-select"
            value={selectedDoctorId}
            onChange={(e) => setSelectedDoctorId(e.target.value)}
            className="block w-full px-3 py-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="" disabled>-- Select your doctor --</option>
            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                Dr. {doctor.firstName} {doctor.lastName}
              </option>
            ))}
          </select>
        </div>

        {/* Premium feedback messages with icons */}
        {error && (
          <div className="flex items-center space-x-2 text-sm text-red-600 p-3 bg-red-50 rounded-md">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="flex items-center space-x-2 text-sm text-green-600 p-3 bg-green-50 rounded-md">
            <CheckCircle size={18} />
            <span>{success}</span>
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={isSubmitting || !!success} // Disable button if submitting or already successful
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Linking...' : 'Link Account'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DoctorLink;