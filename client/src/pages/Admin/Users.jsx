import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { adminService } from '../../services/adminService';
import Pagination from '../../components/Pagination';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import { TableSkeleton } from '../../components/Skeleton';
import { useForm } from 'react-hook-form';
import { formatDate } from '../../utils/helpers';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [search, setSearch] = useState('');
  const [editUser, setEditUser] = useState(null);
  const { register, handleSubmit, reset } = useForm();

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await adminService.getUsers({ page, limit: 10, search });
      setUsers(data.data);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const openEdit = (user) => {
    setEditUser(user);
    reset({ name: user.name, email: user.email, mobile: user.mobile, role: user.role });
  };

  const onUpdate = async (formData) => {
    try {
      await adminService.updateUser(editUser._id, formData);
      toast.success('User updated');
      setEditUser(null);
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  };

  const handleDeactivate = async (id) => {
    if (!window.confirm('Deactivate this user?')) return;
    try {
      await adminService.deleteUser(id);
      toast.success('User deactivated');
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed');
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Users</h1>
          <p className="text-sm text-gray-500">View and manage registered users</p>
        </div>
        <input type="text" placeholder="Search users..." className="input-field !w-auto" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      </div>

      {loading ? (
        <div className="card mt-6"><TableSkeleton /></div>
      ) : users.length === 0 ? (
        <div className="card mt-6"><EmptyState title="No users found" description="No registered users" /></div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="pb-3 font-medium text-gray-500">Name</th>
                <th className="pb-3 font-medium text-gray-500">Email</th>
                <th className="pb-3 font-medium text-gray-500">Mobile</th>
                <th className="pb-3 font-medium text-gray-500">Role</th>
                <th className="pb-3 font-medium text-gray-500">Joined</th>
                <th className="pb-3 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-gray-100 dark:border-gray-700/50">
                  <td className="py-3 font-medium">{u.name}</td>
                  <td className="py-3">{u.email}</td>
                  <td className="py-3">{u.mobile}</td>
                  <td className="py-3 capitalize">{u.role}</td>
                  <td className="py-3">{formatDate(u.createdAt)}</td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(u)} className="text-primary-600 hover:underline text-xs">Edit</button>
                      <button onClick={() => handleDeactivate(u._id)} className="text-red-600 hover:underline text-xs">Deactivate</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={page} totalPages={pagination.pages || 1} onPageChange={setPage} />
        </div>
      )}

      <Modal isOpen={!!editUser} onClose={() => setEditUser(null)} title="Edit User">
        <form onSubmit={handleSubmit(onUpdate)} className="space-y-4">
          <div><label className="mb-1 block text-sm font-medium">Name</label><input className="input-field" {...register('name')} /></div>
          <div><label className="mb-1 block text-sm font-medium">Email</label><input className="input-field" {...register('email')} /></div>
          <div><label className="mb-1 block text-sm font-medium">Mobile</label><input className="input-field" {...register('mobile')} /></div>
          <div>
            <label className="mb-1 block text-sm font-medium">Role</label>
            <select className="input-field" {...register('role')}>
              <option value="user">User</option>
              <option value="mechanic">Mechanic</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn-primary">Save</button>
        </form>
      </Modal>
    </div>
  );
};

export default Users;
