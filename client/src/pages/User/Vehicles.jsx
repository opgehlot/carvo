import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { vehicleService } from '../../services/vehicleService';
import { FUEL_TYPES, getImageUrl } from '../../utils/helpers';
import Modal from '../../components/Modal';
import Pagination from '../../components/Pagination';
import EmptyState from '../../components/EmptyState';
import Spinner from '../../components/Spinner';
import { TableSkeleton } from '../../components/Skeleton';

const VehicleList = ({ isAdmin = false }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await vehicleService.getAll({ page, limit: 10, search });
      setVehicles(data.data);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load vehicles');
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => { fetchVehicles(); }, [fetchVehicles]);

  const openModal = (vehicle = null) => {
    setEditing(vehicle);
    if (vehicle) {
      reset(vehicle);
    } else {
      reset({ fuelType: 'Petrol', currentKm: 0 });
    }
    setModalOpen(true);
  };

  const onSubmit = async (formData) => {
    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([key, val]) => {
        if (val !== undefined && val !== null && key !== 'vehicleImage') fd.append(key, val);
      });
      const fileInput = document.getElementById('vehicleImage');
      if (fileInput?.files[0]) fd.append('vehicleImage', fileInput.files[0]);

      if (editing) {
        await vehicleService.update(editing._id, fd);
        toast.success('Vehicle updated successfully');
      } else {
        await vehicleService.create(fd);
        toast.success('Vehicle added successfully');
      }
      setModalOpen(false);
      fetchVehicles();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    try {
      await vehicleService.delete(id);
      toast.success('Vehicle deleted successfully');
      fetchVehicles();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isAdmin ? 'All Vehicles' : 'My Vehicles'}
          </h1>
          <p className="text-sm text-gray-500">Manage your vehicle fleet</p>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search vehicles..."
            className="input-field !w-auto"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
          {!isAdmin && (
            <button onClick={() => openModal()} className="btn-primary">Add Vehicle</button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="card mt-6"><TableSkeleton /></div>
      ) : vehicles.length === 0 ? (
        <div className="card mt-6">
          <EmptyState
            title="No vehicles found"
            description="Add your first vehicle to get started"
            action={!isAdmin && <button onClick={() => openModal()} className="btn-primary">Add Vehicle</button>}
          />
        </div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="pb-3 font-medium text-gray-500">Vehicle No.</th>
                <th className="pb-3 font-medium text-gray-500">Brand / Model</th>
                <th className="pb-3 font-medium text-gray-500">Year</th>
                <th className="pb-3 font-medium text-gray-500">Fuel</th>
                <th className="pb-3 font-medium text-gray-500">KM</th>
                {isAdmin && <th className="pb-3 font-medium text-gray-500">Owner</th>}
                {!isAdmin && <th className="pb-3 font-medium text-gray-500">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v._id} className="border-b border-gray-100 dark:border-gray-700/50">
                  <td className="py-3 font-medium">{v.vehicleNumber}</td>
                  <td className="py-3">{v.brand} {v.model}</td>
                  <td className="py-3">{v.year}</td>
                  <td className="py-3">{v.fuelType}</td>
                  <td className="py-3">{v.currentKm?.toLocaleString()}</td>
                  {isAdmin && <td className="py-3">{v.owner?.name}</td>}
                  {!isAdmin && (
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openModal(v)} className="text-primary-600 hover:underline text-xs">Edit</button>
                        <button onClick={() => handleDelete(v._id)} className="text-red-600 hover:underline text-xs">Delete</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={page} totalPages={pagination.pages || 1} onPageChange={setPage} />
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Vehicle' : 'Add Vehicle'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
          {[
            { name: 'vehicleNumber', label: 'Vehicle Number', required: true },
            { name: 'ownerName', label: 'Owner Name', required: true },
            { name: 'brand', label: 'Brand', required: true },
            { name: 'model', label: 'Model', required: true },
            { name: 'year', label: 'Year', type: 'number', required: true },
            { name: 'color', label: 'Color', required: true },
            { name: 'insuranceNumber', label: 'Insurance Number' },
            { name: 'registrationNumber', label: 'Registration Number' },
            { name: 'engineNumber', label: 'Engine Number' },
            { name: 'chassisNumber', label: 'Chassis Number' },
            { name: 'currentKm', label: 'Current KM', type: 'number' },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-1 block text-sm font-medium">{field.label}</label>
              <input
                type={field.type || 'text'}
                className="input-field"
                {...register(field.name, { required: field.required ? `${field.label} is required` : false })}
              />
              {errors[field.name] && <p className="mt-1 text-xs text-red-500">{errors[field.name].message}</p>}
            </div>
          ))}
          <div>
            <label className="mb-1 block text-sm font-medium">Fuel Type</label>
            <select className="input-field" {...register('fuelType', { required: true })}>
              {FUEL_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Vehicle Image</label>
            <input type="file" id="vehicleImage" accept="image/*" className="text-sm" />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-3">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">{editing ? 'Update' : 'Add'} Vehicle</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default VehicleList;
