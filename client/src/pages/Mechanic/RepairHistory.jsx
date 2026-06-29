import { useState, useEffect } from 'react';
import { bookingService } from '../../services/bookingService';
import StatusBadge from '../../components/StatusBadge';
import EmptyState from '../../components/EmptyState';
import { TableSkeleton } from '../../components/Skeleton';
import { formatDate } from '../../utils/helpers';

const RepairHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingService.getAll({ status: 'Completed', limit: 50 })
      .then(({ data }) => setBookings(data.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Repair History</h1>
      <p className="mt-1 text-sm text-gray-500">Completed repair records</p>

      {loading ? (
        <div className="card mt-6"><TableSkeleton cols={5} /></div>
      ) : bookings.length === 0 ? (
        <div className="card mt-6"><EmptyState title="No history" description="No completed repairs yet" /></div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="pb-3 font-medium text-gray-500">Vehicle</th>
                <th className="pb-3 font-medium text-gray-500">Customer</th>
                <th className="pb-3 font-medium text-gray-500">Notes</th>
                <th className="pb-3 font-medium text-gray-500">Status</th>
                <th className="pb-3 font-medium text-gray-500">Completed</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id} className="border-b border-gray-100 dark:border-gray-700/50">
                  <td className="py-3 font-medium">{b.vehicle?.vehicleNumber}</td>
                  <td className="py-3">{b.user?.name}</td>
                  <td className="py-3 max-w-xs truncate">{b.repairNotes || '-'}</td>
                  <td className="py-3"><StatusBadge status={b.status} /></td>
                  <td className="py-3">{formatDate(b.completedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RepairHistory;
