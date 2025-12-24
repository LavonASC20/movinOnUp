import { WeekScheduleCard } from '@/components/WeekScheduleCard';
import { ProgressIndicatorChart } from '@/components/ProgressIndicatorChart';
import { PendingAssignmentsCard } from '@/components/PendingAssignmentsCard';

export default function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold text-gray-900">Student Home Dashboard</h1>
      
      {/* Grid Layout for Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Top priority items */}
        <WeekScheduleCard />
        <ProgressIndicatorChart />
        <PendingAssignmentsCard />
      </div>
    
    </div>
  );
}