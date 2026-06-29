import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { getImageUrl } from '../utils/helpers';
import Spinner from '../components/Spinner';

const Profile = ({ role = 'user' }) => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [preview, setPreview] = useState('');
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { register: registerPw, handleSubmit: handleSubmitPw, watch, reset: resetPw, formState: { errors: pwErrors } } = useForm();

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        specialization: user.specialization || '',
        experience: user.experience || 0,
      });
      setPreview(getImageUrl(user.profilePicture));
    }
  }, [user, reset]);

  const onSubmitProfile = async (data) => {
    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        if (data[key] !== undefined && data[key] !== '') formData.append(key, data[key]);
      });
      const fileInput = document.getElementById('profilePicture');
      if (fileInput?.files[0]) formData.append('profilePicture', fileInput.files[0]);

      const { data: res } = await authService.updateProfile(formData);
      updateUser(res.data);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const onSubmitPassword = async (data) => {
    setPwLoading(true);
    try {
      await authService.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });
      toast.success('Password changed successfully');
      resetPw();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Password change failed');
    } finally {
      setPwLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Profile Settings</h1>
      <p className="mt-1 text-sm text-gray-500">Manage your account information</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Edit Profile</h2>
          <form onSubmit={handleSubmit(onSubmitProfile)} className="mt-4 space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                {preview ? (
                  <img src={preview} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-gray-400">
                    {user?.name?.charAt(0)}
                  </div>
                )}
              </div>
              <input type="file" id="profilePicture" accept="image/*" onChange={handleImageChange} className="text-sm" />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Name</label>
              <input className="input-field" {...register('name', { required: 'Name is required' })} />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input className="input-field" {...register('email', { required: 'Email is required' })} />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Mobile</label>
              <input className="input-field" {...register('mobile', { required: 'Mobile is required' })} />
              {errors.mobile && <p className="mt-1 text-xs text-red-500">{errors.mobile.message}</p>}
            </div>

            {role === 'mechanic' && (
              <>
                <div>
                  <label className="mb-1 block text-sm font-medium">Specialization</label>
                  <input className="input-field" {...register('specialization')} />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Experience (years)</label>
                  <input type="number" className="input-field" {...register('experience')} />
                </div>
              </>
            )}

            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? <Spinner size="sm" /> : 'Save Changes'}
            </button>
          </form>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Change Password</h2>
          <form onSubmit={handleSubmitPw(onSubmitPassword)} className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Current Password</label>
              <input type="password" className="input-field" {...registerPw('currentPassword', { required: 'Required' })} />
              {pwErrors.currentPassword && <p className="mt-1 text-xs text-red-500">{pwErrors.currentPassword.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">New Password</label>
              <input type="password" className="input-field" {...registerPw('newPassword', { required: 'Required', minLength: { value: 8, message: 'Min 8 characters' } })} />
              {pwErrors.newPassword && <p className="mt-1 text-xs text-red-500">{pwErrors.newPassword.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Confirm Password</label>
              <input type="password" className="input-field" {...registerPw('confirmPassword', { required: 'Required', validate: (v) => v === watch('newPassword') || 'Passwords do not match' })} />
              {pwErrors.confirmPassword && <p className="mt-1 text-xs text-red-500">{pwErrors.confirmPassword.message}</p>}
            </div>
            <button type="submit" disabled={pwLoading} className="btn-primary">
              {pwLoading ? <Spinner size="sm" /> : 'Change Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
