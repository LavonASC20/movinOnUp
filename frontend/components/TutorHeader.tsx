import Link from 'next/link';

export const TutorHeader = () => {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200 shadow-sm">
      {/* Left: Branding/Quick Nav */}
      <div className="text-xl font-bold text-indigo-600">
        <Link href="/tutor/dashboard/">
          Movin&apos; On Up
        </Link>
      </div>

      { /* May want to include more such as a status bar, profile icon, etc */ }
    </header>
  );
};