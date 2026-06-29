import { useState, useEffect } from 'react';
import { mechanicService } from '../../services/mechanicService';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import { CardSkeleton } from '../../components/Skeleton';
import { formatDate } from '../../utils/helpers';

const MechanicDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mechanicService.getDashboard()
      .then(({ data: res }) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div><h1 className="text-2xl font-bold mb-6">Mechanic Dashboard</h1><CardSkeleton /></div>;

  const { stats, recentBookings } = data || {};

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mechanic Dashboard</h1>
      <p className="mt-1 text-sm text-gray-500">Your assigned work overview</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Assigned" value={stats?.total || 0} color="primary" />
        <StatCard title="Pending" value={stats?.pendingCount || 0} color="yellow" />
        <StatCard title="Working" value={stats?.workingCount || 0} color="indigo" />
        <StatCard title="Completed" value={stats?.completedCount || 0} color="green" />
      </div>

      <div className="card mt-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Assignments</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="pb-3 font-medium text-gray-500">Vehicle</th>
                <th className="pb-3 font-medium text-gray-500">Customer</th>
                <th className="pb-3 font-medium text-gray-500">Status</th>
                <th className="pb-3 font-medium text-gray-500">Updated</th>
              </tr>
            </thead>
            <tbody>
              {(recentBookings || []).map((b) => (
                <tr key={b._id} className="border-b border-gray-100 dark:border-gray-700/50">
                  <td className="py-3">{b.vehicle?.vehicleNumber} - {b.vehicle?.brand}</td>
                  <td className="py-3">{b.user?.name}</td>
                  <td className="py-3"><StatusBadge status={b.status} /></td>
                  <td className="py-3">{formatDate(b.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MechanicDashboard;
