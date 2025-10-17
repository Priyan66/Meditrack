// This is our main Navigation Bar component.
// It is a client component because it needs to check the user's session status.
'use client';

import Link from 'next/link'; // For client-side navigation between pages.
import { useSession, signOut } from 'next-auth/react'; // To check session and sign out.

const Navbar = () => {
  // We use the `useSession` hook to get the user's login status.
  const { data: session, status } = useSession();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Home Link */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-indigo-600">
              MediTrack
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            {/* We use the `status` to decide which links to show. */}
            
            {/* While the session is loading, we can show a placeholder or nothing. */}
            {status === 'loading' && (
              <div className="text-sm text-gray-500">Loading...</div>
            )}

            {/* If the user is authenticated (logged in)... */}
            {status === 'authenticated' && (
              <>
                <Link href="/dashboard" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="px-3 py-2 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  Sign Out
                </button>
              </>
            )}

            {/* If the user is unauthenticated (logged out)... */}
            {status === 'unauthenticated' && (
              <>
                <Link href="/login" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
                  Login
                </Link>
                <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;