// This is our new "smart" dashboard page. It acts as a router.
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

// We import our two new dashboard components.
import PatientDashboard from '@/components/PatientDashboard';
import DoctorDashboard from '@/components/DoctorDashboard';

const DashboardPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/login');
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  // This is the core of our new logic.
  if (session) {
    return (
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="bg-white shadow rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800">
              Welcome back, {session.user?.email}!
            </h2>
            <p className="mt-1 text-sm text-gray-500">You are logged in as a: <strong>{session.user?.role}</strong></p>
          </div>

          {/* We check the user's role from the session and render the correct component. */}
          {session.user?.role === 'PATIENT' && <PatientDashboard />}
          {session.user?.role === 'DOCTOR' && <DoctorDashboard />}

        </div>
      </main>
    );
  }

  return null;
};

export default DashboardPage;