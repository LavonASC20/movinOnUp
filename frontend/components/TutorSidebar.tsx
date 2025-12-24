import Link from 'next/link';
import { signOut } from '@/auth';
// import { usePathname } from 'next/navigation'; // For active link styling

const navItems = [
  { name: 'Home', href: '/tutor/dashboard', icon: '🏠' },
  { name: 'Schedule', href: '/tutor/schedule', icon: '📅' },
  { name: 'Tutor Hub', href: '/tutor/hub', icon: '🧑‍🎓' },
  { name: 'Settings', href: '/tutor/settings', icon: '⚙️' },
]; //consider swapping these emojis for proper icons later (design team)

export const TutorSidebar = () => {
  // In a real component, you would use const pathname = usePathname();
  // to dynamically apply an 'active' class

  return (
    <div className="w-64 flex flex-col bg-indigo-700 text-white shadow-xl">
      {/* Top Section: Logo/Branding (Could be a duplication from the header) */}
      <div className="h-16 flex items-center justify-center border-b border-indigo-600">
        <span className="text-2xl font-extrabold">Tutor Portal</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link 
            key={item.name}
            href={item.href}
            // Simplified class for wireframe - replace with active state logic
            className="flex items-center p-3 rounded-lg text-sm font-medium hover:bg-indigo-600 transition duration-150"
          >
            <span className="mr-3">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Bottom Section: Logout/Help (Optional) */}
      <div className="p-4 border-t border-indigo-600">
        <form
          action={async () => {
            'use server';
            await signOut({ redirectTo: '/' });
          }}
        > 
          <button className="w-full p-3 text-sm font-medium text-left rounded-lg hover:bg-indigo-600 transition duration-150">
            Sign Out
          </button>
        </form>
      </div>
    </div>
  );
};