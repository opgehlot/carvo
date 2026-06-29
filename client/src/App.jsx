import { Routes, Route, Navigate } from 'react-router-dom';
import PublicRoute from './routes/PublicRoute';
import ProtectedRoute from './routes/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminLayout from './layouts/AdminLayout';
import MechanicLayout from './layouts/MechanicLayout';
import UserLayout from './layouts/UserLayout';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminUsers from './pages/Admin/Users';
import AdminMechanics from './pages/Admin/Mechanics';
import AdminVehicles from './pages/Admin/Vehicles';
import AdminBookings from './pages/Admin/Bookings';
import AdminReports from './pages/Admin/Reports';
import AdminSettings from './pages/Admin/Settings';
import MechanicDashboard from './pages/Mechanic/Dashboard';
import AssignedVehicles from './pages/Mechanic/AssignedVehicles';
import RepairHistory from './pages/Mechanic/RepairHistory';
import MechanicProfile from './pages/Mechanic/Profile';
import UserDashboard from './pages/User/Dashboard';
import Vehicles from './pages/User/Vehicles';
import BookService from './pages/User/BookService';
import ServiceHistory from './pages/User/ServiceHistory';
import UserProfile from './pages/User/Profile';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="mechanics" element={<AdminMechanics />} />
          <Route path="vehicles" element={<AdminVehicles />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['mechanic']} />}>
        <Route path="/mechanic" element={<MechanicLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<MechanicDashboard />} />
          <Route path="assigned-vehicles" element={<AssignedVehicles />} />
          <Route path="repair-history" element={<RepairHistory />} />
          <Route path="profile" element={<MechanicProfile />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['user']} />}>
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="book-service" element={<BookService />} />
          <Route path="service-history" element={<ServiceHistory />} />
          <Route path="profile" element={<UserProfile />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
