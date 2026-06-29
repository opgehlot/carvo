import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { bookingService } from '../../services/bookingService';
import { vehicleService } from '../../services/vehicleService';
import Spinner from '../../components/Spinner';

const BookService = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    vehicleService.getAll({ limit: 100 }).then(({ data }) => setVehicles(data.data)).catch(() => {});
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => { if (k !== 'images' && v) fd.append(k, v); });
      const fileInput = document.getElementById('images');
      if (fileInput?.files) {
        Array.from(fileInput.files).forEach((f) => fd.append('images', f));
      }
      await bookingService.create(fd);
      toast.success('Service booked successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Book a Service</h1>
      <p className="mt-1 text-sm text-gray-500">Schedule a service appointment for your vehicle</p>

      <div className="card mt-6 max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Select Vehicle</label>
            <select className="input-field" {...register('vehicle', { required: 'Please select a vehicle' })}>
              <option value="">Choose a vehicle</option>
              {vehicles.map((v) => (
                <option key={v._id} value={v._id}>{v.vehicleNumber} - {v.brand} {v.model}</option>
              ))}
            </select>
            {errors.vehicle && <p className="mt-1 text-xs text-red-500">{errors.vehicle.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Problem Description</label>
            <textarea className="input-field" rows={4} placeholder="Describe the issue..." {...register('problemDescription', { required: 'Description is required' })} />
            {errors.problemDescription && <p className="mt-1 text-xs text-red-500">{errors.problemDescription.message}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Preferred Date</label>
              <input type="date" className="input-field" {...register('preferredDate', { required: 'Date is required' })} />
              {errors.preferredDate && <p className="mt-1 text-xs text-red-500">{errors.preferredDate.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Preferred Time</label>
              <input type="time" className="input-field" {...register('preferredTime', { required: 'Time is required' })} />
              {errors.preferredTime && <p className="mt-1 text-xs text-red-500">{errors.preferredTime.message}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Upload Images (optional)</label>
            <input type="file" id="images" accept="image/*" multiple className="text-sm" />
          </div>

          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? <Spinner size="sm" /> : 'Book Service'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookService;
