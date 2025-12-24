import { WeekScheduleCard } from '@/components/WeekScheduleCard';
import { RecentActivityCard } from '@/components/RecentActivityCard';
import { MatchQueueCard } from '@/components/MatchQueueCard';

export default function TutorDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold text-gray-900">Tutor Home Dashboard</h1>
      
      {/* Grid Layout for Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Top priority items */}
        <WeekScheduleCard />
        <RecentActivityCard />
        <MatchQueueCard />
      </div>
    </div>
  );
};