import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { adminService } from '../../services/adminService';
import Pagination from '../../components/Pagination';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import { TableSkeleton } from '../../components/Skeleton';
import { formatDate } from '../../utils/helpers';

const Mechanics = () => {
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

  const fetchMechanics = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await adminService.getMechanics({ page, limit: 10, search });
      setMechanics(data.data);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load mechanics');
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => { fetchMechanics(); }, [fetchMechanics]);

  const onCreate = async (formData) => {
    try {
      await adminService.createMechanic(formData);
      toast.success('Mechanic created successfully');
      setCreateOpen(false);
      reset();
      fetchMechanics();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Creation failed');
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Mechanics</h1>
          <p className="text-sm text-gray-500">View and add mechanics</p>
        </div>
        <div className="flex gap-3">
          <input type="text" placeholder="Search..." className="input-field !w-auto" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          <button onClick={() => setCreateOpen(true)} className="btn-primary">Add Mechanic</button>
        </div>
      </div>

      {loading ? (
        <div className="card mt-6"><TableSkeleton /></div>
      ) : mechanics.length === 0 ? (
        <div className="card mt-6"><EmptyState title="No mechanics" description="Add your first mechanic" action={<button onClick={() => setCreateOpen(true)} className="btn-primary">Add Mechanic</button>} /></div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="pb-3 font-medium text-gray-500">Name</th>
                <th className="pb-3 font-medium text-gray-500">Email</th>
                <th className="pb-3 font-medium text-gray-500">Mobile</th>
                <th className="pb-3 font-medium text-gray-500">Specialization</th>
                <th className="pb-3 font-medium text-gray-500">Experience</th>
                <th className="pb-3 font-medium text-gray-500">Joined</th>
              </tr>
            </thead>
            <tbody>
              {mechanics.map((m) => (
                <tr key={m._id} className="border-b border-gray-100 dark:border-gray-700/50">
                  <td className="py-3 font-medium">{m.name}</td>
                  <td className="py-3">{m.email}</td>
                  <td className="py-3">{m.mobile}</td>
                  <td className="py-3">{m.specialization || '-'}</td>
                  <td className="py-3">{m.experience} yrs</td>
                  <td className="py-3">{formatDate(m.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={page} totalPages={pagination.pages || 1} onPageChange={setPage} />
        </div>
      )}

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Add Mechanic" size="lg">
        <form onSubmit={handleSubmit(onCreate)} className="grid gap-4 sm:grid-cols-2">
          <div><label className="mb-1 block text-sm font-medium">Name</label><input className="input-field" {...register('name', { required: true })} /></div>
          <div><label className="mb-1 block text-sm font-medium">Email</label><input className="input-field" {...register('email', { required: true })} /></div>
          <div><label className="mb-1 block text-sm font-medium">Mobile</label><input className="input-field" {...register('mobile', { required: true })} /></div>
          <div><label className="mb-1 block text-sm font-medium">Specialization</label><input className="input-field" {...register('specialization')} /></div>
          <div><label className="mb-1 block text-sm font-medium">Experience (years)</label><input type="number" className="input-field" {...register('experience')} /></div>
          <div><label className="mb-1 block text-sm font-medium">Password</label><input type="password" className="input-field" {...register('password', { required: true, minLength: 8 })} /></div>
          <div className="sm:col-span-2"><button type="submit" className="btn-primary">Create Mechanic</button></div>
        </form>
      </Modal>
    </div>
  );
};

export default Mechanics;
