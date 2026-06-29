import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { bookingService } from '../../services/bookingService';
import { vehicleService } from '../../services/vehicleService';
import { adminService } from '../../services/adminService';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import Pagination from '../../components/Pagination';
import EmptyState from '../../components/EmptyState';
import { TableSkeleton } from '../../components/Skeleton';
import { formatDate, MECHANIC_STATUSES, SERVICE_STATUSES } from '../../utils/helpers';

const BookingsList = ({ role = 'user' }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [statusFilter, setStatusFilter] = useState('');
  const [editModal, setEditModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [mechanics, setMechanics] = useState([]);
  const { register, handleSubmit, reset } = useForm();

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (statusFilter) params.status = statusFilter;
      const { data } = await bookingService.getAll(params);
      setBookings(data.data);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  useEffect(() => {
    if (role === 'admin') {
      adminService.getMechanics().then(({ data }) => setMechanics(data.data)).catch(() => {});
    }
  }, [role]);

  const openEdit = (booking) => {
    setSelected(booking);
    reset({
      status: booking.status,
      assignedMechanic: booking.assignedMechanic?._id || '',
      repairNotes: booking.repairNotes || '',
      mechanicStatus: booking.mechanicStatus || 'Pending',
      serviceCost: booking.serviceCost || 0,
    });
    setEditModal(true);
  };

  const onUpdate = async (formData) => {
    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([k, v]) => { if (v !== undefined && v !== '') fd.append(k, v); });
      const fileInput = document.getElementById('completedImages');
      if (fileInput?.files) {
        Array.from(fileInput.files).forEach((f) => fd.append('completedImages', f));
      }
      await bookingService.update(selected._id, fd);
      toast.success('Booking updated successfully');
      setEditModal(false);
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this booking?')) return;
    try {
      await bookingService.delete(id);
      toast.success('Booking deleted');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  const title = role === 'admin' ? 'Service Bookings' : role === 'mechanic' ? 'Assigned Services' : 'Service History';

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
          <p className="text-sm text-gray-500">Track and manage service requests</p>
        </div>
        <select className="input-field !w-auto" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          {SERVICE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="card mt-6"><TableSkeleton cols={6} /></div>
      ) : bookings.length === 0 ? (
        <div className="card mt-6"><EmptyState title="No bookings found" description="No service requests to display" /></div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="pb-3 font-medium text-gray-500">Vehicle</th>
                <th className="pb-3 font-medium text-gray-500">Problem</th>
                <th className="pb-3 font-medium text-gray-500">Date</th>
                <th className="pb-3 font-medium text-gray-500">Status</th>
                {role !== 'user' && <th className="pb-3 font-medium text-gray-500">Customer</th>}
                {role === 'admin' && <th className="pb-3 font-medium text-gray-500">Mechanic</th>}
                <th className="pb-3 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id} className="border-b border-gray-100 dark:border-gray-700/50">
                  <td className="py-3 font-medium">{b.vehicle?.vehicleNumber}</td>
                  <td className="py-3 max-w-xs truncate">{b.problemDescription}</td>
                  <td className="py-3">{formatDate(b.preferredDate)}</td>
                  <td className="py-3"><StatusBadge status={b.status} /></td>
                  {role !== 'user' && <td className="py-3">{b.user?.name}</td>}
                  {role === 'admin' && <td className="py-3">{b.assignedMechanic?.name || 'Unassigned'}</td>}
                  <td className="py-3">
                    <div className="flex gap-2">
                      {(role === 'admin' || role === 'mechanic') && (
                        <button onClick={() => openEdit(b)} className="text-primary-600 hover:underline text-xs">Manage</button>
                      )}
                      {role === 'user' && b.status === 'Pending' && (
                        <button onClick={() => openEdit({ ...b, status: 'Cancelled' })} className="text-red-600 hover:underline text-xs">Cancel</button>
                      )}
                      {role === 'admin' && (
                        <button onClick={() => handleDelete(b._id)} className="text-red-600 hover:underline text-xs">Delete</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={page} totalPages={pagination.pages || 1} onPageChange={setPage} />
        </div>
      )}

      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Manage Booking" size="lg">
        <form onSubmit={handleSubmit(onUpdate)} className="space-y-4">
          {role === 'admin' && (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium">Status</label>
                <select className="input-field" {...register('status')}>
                  {SERVICE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Assign Mechanic</label>
                <select className="input-field" {...register('assignedMechanic')}>
                  <option value="">Select Mechanic</option>
                  {mechanics.map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Service Cost (₹)</label>
                <input type="number" className="input-field" {...register('serviceCost')} />
              </div>
            </>
          )}
          {(role === 'mechanic' || role === 'admin') && (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium">Mechanic Status</label>
                <select className="input-field" {...register('mechanicStatus')}>
                  {MECHANIC_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Repair Notes</label>
                <textarea className="input-field" rows={3} {...register('repairNotes')} />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Upload Completed Images</label>
                <input type="file" id="completedImages" accept="image/*" multiple className="text-sm" />
              </div>
            </>
          )}
          {role === 'user' && selected?.status === 'Cancelled' && (
            <input type="hidden" {...register('status')} value="Cancelled" />
          )}
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setEditModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Update</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default BookingsList;
