import { useState, useEffect } from 'react';
import { userService } from '../../services/userService';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import { CardSkeleton } from '../../components/Skeleton';
import { formatDate } from '../../utils/helpers';

const UserDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userService.getDashboard()
      .then(({ data: res }) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div><h1 className="text-2xl font-bold mb-6">Dashboard</h1><CardSkeleton /></div>;

  const { stats, vehicles, upcomingServices, completedServices, notifications, recentActivity } = data || {};

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-gray-500">Welcome back! Here&apos;s your overview</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="My Vehicles" value={stats?.totalVehicles || 0} color="primary" />
        <StatCard title="Upcoming Services" value={stats?.upcomingServices || 0} color="yellow" />
        <StatCard title="Completed Services" value={stats?.completedServices || 0} color="green" />
        <StatCard title="Notifications" value={stats?.unreadNotifications || 0} color="indigo" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Upcoming Services</h2>
          <div className="mt-4 space-y-3">
            {(upcomingServices || []).length === 0 ? (
              <p className="text-sm text-gray-500">No upcoming services</p>
            ) : (
              upcomingServices.map((s) => (
                <div key={s._id} className="flex items-center justify-between rounded-lg border border-gray-100 p-3 dark:border-gray-700">
                  <div>
                    <p className="font-medium text-sm">{s.vehicle?.vehicleNumber}</p>
                    <p className="text-xs text-gray-500">{formatDate(s.preferredDate)} at {s.preferredTime}</p>
                  </div>
                  <StatusBadge status={s.status} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h2>
          <div className="mt-4 space-y-3">
            {(notifications || []).slice(0, 5).map((n) => (
              <div key={n._id} className={`rounded-lg border p-3 ${n.isRead ? 'border-gray-100 dark:border-gray-700' : 'border-primary-200 bg-primary-50 dark:border-primary-800 dark:bg-primary-900/20'}`}>
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-gray-500 mt-1">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
        <div className="mt-4 space-y-3">
          {(recentActivity || []).map((a) => (
            <div key={a._id} className="flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-700">
              <div>
                <p className="text-sm font-medium">{a.vehicle?.vehicleNumber}</p>
                <p className="text-xs text-gray-500">{formatDate(a.updatedAt)}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
