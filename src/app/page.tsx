// This is the main page of our application.
// Its only job is to provide a clean layout for our primary component.

import RegistrationForm from '@/components/RegistrationForm';

export default function Home() {
  return (
    // We use Flexbox and Tailwind CSS to create a perfect centered layout.
    // 'min-h-screen' ensures it takes up the full height of the screen.
    <main className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <RegistrationForm />
    </main>
  );
}

