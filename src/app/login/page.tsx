// This file creates the dedicated /login page for our application.
// Its only job is to provide a clean layout and display our LoginForm.
import LoginForm from '@/components/LoginForm';

// This is the main function for this page. It MUST be a default export.
// It returns the visual elements (JSX) that will be shown in the browser.
export default function LoginPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      {/* We are telling this page to display our LoginForm component */}
      <LoginForm />
    </main>
  );
}