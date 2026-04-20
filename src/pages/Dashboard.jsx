import React from 'react';
import AnimatedCard from '../components/UI/AnimatedCard';
import { useProgress } from '../hooks/useProgress';
import StatsCard from '../components/Progress/StatsCard';
import WeeklyBarChart from '../components/Progress/WeeklyBarChart';
import { BookOpen, CheckSquare, Target, Clock, AlertTriangle } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/Tasks/TaskCard';

export default function Dashboard() {
  const { stats, weeklyData } = useProgress();
  const { tasks, checkTaskStatus, updateTask, deleteTask } = useTasks();

  const revisionTasks = tasks.filter(t => checkTaskStatus(t) === 'Revision').slice(0, 3);
  const upcomingDeadlines = tasks.filter(t => checkTaskStatus(t) !== 'Completed' && checkTaskStatus(t) !== 'Overdue').slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-950 tracking-tight">Dashboard</h2>
          <p className="text-brand-700 mt-1">Here is a quick overview of your studies.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6">
        <StatsCard title="Total Subjects" value={stats.totalSubjects} icon={BookOpen} color="brand" delay={0} />
        <StatsCard title="Total Topics" value={stats.totalTopics} icon={Target} color="emerald" delay={50} />
        <StatsCard title="Completed Tasks" value={stats.completedTasks} icon={CheckSquare} color="amber" delay={100} />
        <StatsCard title="Pending Tasks" value={stats.pendingTasks} icon={Clock} color="rose" delay={150} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        {/* Weekly Chart */}
        <div className="lg:col-span-2">
           <AnimatedCard delay={200} className="p-6 h-full">
              <h3 className="text-xl font-bold text-brand-950 mb-2">Weekly Productivity</h3>
              <p className="text-sm text-brand-700 mb-4 border-b border-brand-200 pb-4">Tasks completed over the last 7 days.</p>
              <WeeklyBarChart data={weeklyData} />
           </AnimatedCard>
        </div>
        
        {/* Alerts & Reminders */}
        <div className="space-y-6 flex flex-col h-full">
           <AnimatedCard delay={250} className="p-6 border-t-4 border-brand-600 flex-1">
             <div className="flex items-center gap-2 mb-4">
               <AlertTriangle className="text-brand-600 w-5 h-5" />
               <h3 className="font-bold text-brand-950 tracking-tight">Needs Revision</h3>
             </div>
             <div className="space-y-3">
                {revisionTasks.length > 0 ? revisionTasks.map(t => (
                  <TaskCard key={t.id} task={t} onEdit={updateTask} onDelete={deleteTask} />
                )) : (
                  <div className="p-4 bg-brand-100 rounded-lg border border-brand-200 text-center">
                    <p className="text-sm font-medium text-brand-800">Great job!</p>
                    <p className="text-xs text-brand-700 mt-1">No revision tasks pending right now.</p>
                  </div>
                )}
             </div>
           </AnimatedCard>

           <AnimatedCard delay={300} className="p-6 border-t-4 border-amber-500 flex-1">
             <div className="flex items-center gap-2 mb-4">
               <Clock className="text-amber-500 w-5 h-5" />
               <h3 className="font-bold text-brand-950 tracking-tight">Upcoming Deadlines</h3>
             </div>
             <div className="space-y-3">
                {upcomingDeadlines.length > 0 ? upcomingDeadlines.map(t => (
                  <TaskCard key={t.id} task={t} onEdit={updateTask} onDelete={deleteTask} />
                )) : (
                  <div className="p-4 bg-brand-100 rounded-lg border border-brand-200 text-center">
                    <p className="text-sm font-medium text-brand-800">All caught up!</p>
                    <p className="text-xs text-brand-700 mt-1">No pending tasks with deadlines.</p>
                  </div>
                )}
             </div>
           </AnimatedCard>
        </div>
      </div>
    </div>
  )
}
