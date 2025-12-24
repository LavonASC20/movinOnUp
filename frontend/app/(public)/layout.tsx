import { NavbarSubsection } from '@/components/NavbarSubsection';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {/* The Navbar is rendered only for this group */}
      <NavbarSubsection /> 
      <main>
        {children}
      </main>
    </div>
  );
}