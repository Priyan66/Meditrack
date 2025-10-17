// This special component uses React's "Context" feature to provide
// session data (the "logged-in status") to every other component in our app.
'use client';

import { SessionProvider } from 'next-auth/react';

type Props = {
  children?: React.ReactNode;
};

// This is our new component.
export default function AuthProvider({ children }: Props) {
  // It simply renders the SessionProvider from NextAuth and displays
  // whatever page or component is passed to it inside the {children}.
  return <SessionProvider>{children}</SessionProvider>;
}