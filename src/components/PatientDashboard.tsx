// This component contains all the features for a logged-in Patient.
'use client';

import React, { useState } from 'react';
import HealthLogForm from '@/components/HealthLogForm';
import HealthLogList from '@/components/HealthLogList';
// 1. IMPORT our new premium component.
import DoctorLink from '@/components/DoctorLink';

const PatientDashboard = () => {
  // This state is the "trigger" to tell the list to refresh.
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="space-y-8">
      {/* 2. PLACE our new DoctorLink component here. */}
      {/* It will appear at the top of the patient's dashboard. */}
      <DoctorLink />

      {/* The existing health log features remain below. */}
      <HealthLogForm onLogSaved={() => setRefreshKey(prevKey => prevKey + 1)} />
      <HealthLogList refreshKey={refreshKey} />
    </div>
  );
};

export default PatientDashboard;