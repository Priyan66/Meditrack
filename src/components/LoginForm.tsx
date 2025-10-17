// This is our interactive, client-side component for handling user login.
'use client';

import { useState, FormEvent } from 'react';
import { signIn } from 'next-auth/react'; // The magic function from NextAuth.js
import { useRouter } from 'next/navigation'; // To redirect the user after login

const LoginForm = () => {
  // --- STATE MANAGEMENT ---
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter(); // Initialize the router for navigation.

  // --- EVENT HANDLERS ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prevState => ({ ...prevState, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // This is the core of our login logic.
      // We call the `signIn` function from NextAuth.js.
      const result = await signIn('credentials', {
        redirect: false, // We handle the redirect manually.
        email: formData.email,
        password: formData.password,
      });

      if (result?.error) {
        // If NextAuth.js returns an error (e.g., "Invalid credentials"), display it.
        setError('Invalid email or password. Please try again.');
      } else {
        // If login is successful, redirect the user to their dashboard.
        router.push('/dashboard');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- JSX: The UI Structure ---
  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl font-sans">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Welcome Back to MediTrack
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Sign in to access your health dashboard.
        </p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4 rounded-md shadow-sm">
            <div>
                <label htmlFor="email" className="sr-only">Email Address</label>
                <input id="email" name="email" type="email" required className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Email Address" onChange={handleInputChange} />
            </div>
            <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <input id="password" name="password" type="password" required className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Password" onChange={handleInputChange} />
            </div>
        </div>

        {error && <p className="text-sm text-center font-medium text-red-600">{error}</p>}

        <div>
            <button type="submit" disabled={isLoading} className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors">
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;