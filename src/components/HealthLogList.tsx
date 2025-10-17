// This component fetches and displays a list of the user's past health logs as professional "Data Cards".
'use client';

import { useState, useEffect } from 'react';
import { HeartPulse, Thermometer, Droplets, Gauge, Stethoscope } from 'lucide-react';

// We define a type for our health record data for better code quality.
type HealthRecord = {
  id: string;
  createdAt: string;
  bloodPressureSystolic: number | null;
  bloodPressureDiastolic: number | null;
  heartRate: number | null;
  bodyTemperature: number | null;
  bloodSugar: number | null;
  symptoms: string | null;
  notes: string | null;
};

// This is the new prop our component will accept to know when to refresh.
type HealthLogListProps = {
  refreshKey: number;
};

const HealthLogList = ({ refreshKey }: HealthLogListProps) => {
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // This `useEffect` hook now runs whenever the component loads OR when the `refreshKey` changes.
  useEffect(() => {
    const fetchRecords = async () => {
      setIsLoading(true); // Set loading to true at the start of a fetch
      try {
        const response = await fetch('/api/health-records');
        if (!response.ok) throw new Error('Failed to fetch health records.');
        const data = await response.json();
        setRecords(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecords();
  }, [refreshKey]); // The dependency on `refreshKey` is the magic for auto-updating.

  if (isLoading) return <p className="text-center text-gray-500">Loading your health history...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div className="bg-white shadow rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Your Health History</h2>
      {records.length === 0 ? (
        <p className="text-center text-gray-500">You have no saved health logs yet.</p>
      ) : (
        <div className="space-y-6">
          {records.map((record) => (
            <div key={record.id} className="bg-gray-50 p-6 border border-gray-200 rounded-lg shadow-sm">
              <p className="text-md font-semibold text-gray-900 mb-4">
                {new Date(record.createdAt).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700">
                {record.bloodPressureSystolic && (
                  <div className="flex items-center space-x-2"><Stethoscope size={18} className="text-indigo-500" /><span>BP: {record.bloodPressureSystolic} / {record.bloodPressureDiastolic}</span></div>
                )}
                {record.heartRate && (
                  <div className="flex items-center space-x-2"><HeartPulse size={18} className="text-red-500" /><span>Heart Rate: {record.heartRate} bpm</span></div>
                )}
                {record.bodyTemperature && (
                  <div className="flex items-center space-x-2"><Thermometer size={18} className="text-orange-500" /><span>Temp: {record.bodyTemperature}°F</span></div>
                )}
                {record.bloodSugar && (
                  <div className="flex items-center space-x-2"><Droplets size={18} className="text-blue-500" /><span>Blood Sugar: {record.bloodSugar} mg/dL</span></div>
                )}
              </div>
              {record.symptoms && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-800">Symptoms:</h4>
                  <p className="text-gray-600">{record.symptoms}</p>
                </div>
              )}
              {record.notes && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-800">Notes:</h4>
                  <p className="text-gray-600">{record.notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HealthLogList;