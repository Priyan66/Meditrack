// This component fetches and displays a list of a doctor's assigned patients.
'use client';

import React, { useState, useEffect } from 'react';
import { Users } from 'lucide-react'; // We'll use icons for a professional look.
import Link from 'next/link'; // For client-side navigation between pages.

// We define a type for our patient data for better code quality and safety.
type Patient = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
};

const DoctorDashboard = () => {
  // State to hold the list of patients, the loading status, and any errors.
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // This `useEffect` hook runs automatically when the component first loads.
  useEffect(() => {
    // We define an async function inside to fetch the data.
    const fetchPatients = async () => {
      try {
        // We make a GET request to our backend API.
        const response = await fetch('/api/patients');
        if (!response.ok) {
          throw new Error('Failed to fetch patient list.');
        }
        const data = await response.json();
        setPatients(data); // We save the fetched list of patients in our state.
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false); // We are done loading, whether it succeeded or failed.
      }
    };

    fetchPatients();
  }, []); // The empty array [] ensures this effect runs only once when the component mounts.

  return (
    <div className="bg-white shadow rounded-lg p-8">
      <div className="flex items-center space-x-3 mb-6">
        <Users className="h-8 w-8 text-indigo-600" />
        <h2 className="text-2xl font-semibold text-gray-800">My Patients</h2>
      </div>
      
      {/* This is the corrected logic. We use conditional rendering directly inside the JSX
        instead of a broken separate function. This is cleaner and safer.
      */}
      {isLoading && (
        <p className="text-center text-gray-500">Loading patient list...</p>
      )}

      {error && (
        <p className="text-center text-red-500">Error: {error}</p>
      )}

      {!isLoading && !error && patients.length === 0 && (
        <p className="text-center text-gray-500">You have no patients assigned to you yet.</p>
      )}

      {!isLoading && !error && patients.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{patient.firstName} {patient.lastName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{patient.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Link href={`/dashboard/patient/${patient.id}`} className="text-indigo-600 hover:text-indigo-900">
                      View Records
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;