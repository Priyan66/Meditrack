// This is a React "Client Component" because it is interactive.
// The 'use client' directive is essential for components with state and event handlers.
'use client';

import React, { useState, FormEvent } from 'react';

// This is our professional, self-contained UI component for registration.
const RegistrationForm = () => {
  // --- STATE MANAGEMENT ---
  // Using React's 'useState' hook to manage the component's data in real-time.

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'PATIENT', // Default role for new sign-ups.
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // --- EVENT HANDLERS ---

  // This function runs every time the user types, updating our state.
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prevState => ({ ...prevState, [e.target.name]: e.target.value }));
  };

  // This function runs when the user submits the form.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevents the browser's default page reload.
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    // Basic client-side validation for a better user experience.
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setIsLoading(false);
      return;
    }

    try {
      // Send the data to our secure backend API endpoint.
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();

      if (!response.ok) {
        // If the server returns an error, we display it to the user.
        throw new Error(data.message || 'An unexpected error occurred.');
      }

      // On success, we set a clear success message.
      setSuccess('Account created successfully! Welcome to MediTrack.');

    } catch (err: any) {
      // If any error is thrown, we catch it and display it.
      setError(err.message);
    } finally {
      // This always runs, ensuring our loading state is reset.
      setIsLoading(false);
    }
  };

  // --- JSX: The UI Structure ---
  // We use Tailwind CSS for a modern, utility-first design.
  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl font-sans">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Create Your MediTrack Account
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Your journey to better health starts here.
        </p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4 rounded-md">
            <div className="grid grid-cols-2 gap-4">
              <div>
                  <label htmlFor="firstName" className="sr-only">First Name</label>
                  <input id="firstName" name="firstName" type="text" required className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="First Name" onChange={handleInputChange} />
              </div>
              <div>
                  <label htmlFor="lastName" className="sr-only">Last Name</label>
                  <input id="lastName" name="lastName" type="text" required className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Last Name" onChange={handleInputChange} />
              </div>
            </div>
            <div>
                <label htmlFor="email" className="sr-only">Email Address</label>
                <input id="email" name="email" type="email" required className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Email Address" onChange={handleInputChange} />
            </div>
            <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <input id="password" name="password" type="password" required className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Password (min. 6 characters)" onChange={handleInputChange} />
            </div>
            <div>
                <label htmlFor="role" className="text-sm font-medium text-gray-700">I am registering as a:</label>
                <select id="role" name="role" className="mt-1 block w-full px-3 py-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" onChange={handleInputChange}>
                    <option value="PATIENT">Patient</option>
                    <option value="DOCTOR">Doctor</option>
                    <option value="FAMILY_MEMBER">Family Member</option>
                </select>
            </div>
        </div>
        
        {/* We conditionally render these blocks to provide clear feedback to the user */}
        {error && <div className="text-sm text-center font-medium text-red-600 p-3 bg-red-50 rounded-md">{error}</div>}
        {success && <div className="text-sm text-center font-medium text-green-600 p-3 bg-green-50 rounded-md">{success}</div>}

        <div>
            <button type="submit" disabled={isLoading} className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors">
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;