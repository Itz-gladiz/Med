import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";

// AUTH
import Login from "../pages/auth/Login.jsx";

// PUBLIC
import Home from "../pages/public/Home.jsx";
import LoginPublic from "../pages/public/LoginPublic.jsx";
import Register from "../pages/public/Register.jsx";
import BookAppointment from "../pages/public/BookAppointment.jsx";

// ADMIN
import Dashboard from "../pages/dashboard/Dashboard.jsx";
import Patients from "../pages/patients/Patients.jsx";
import AddPatient from "../pages/patients/AddPatient.jsx";
import EditPatient from "../pages/patients/EditPatient.jsx";
import Doctors from "../pages/doctors/Doctors.jsx";
import AddDoctor from "../pages/doctors/AddDoctor.jsx";
import EditDoctor from "../pages/doctors/EditDoctor.jsx";
import Appointments from "../pages/appointments/Appointments.jsx";
import EditAppointment from "../pages/appointments/EditAppointment.jsx";
import Queue from "../pages/queue/Queue.jsx";
import Statistics from "../pages/statistics/Statistics.jsx";
import Settings from "../pages/settings/Settings.jsx";

// DOCTOR
import DoctorDashboard from "../pages/doctors/DoctorDashboard.jsx";
import DoctorLogin from "../pages/doctors/DoctorLogin.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* DEFAULT */}
      <Route path="/" element={<Navigate to="/home" />} />

      {/* PUBLIC */}
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<LoginPublic />} />
      <Route path="/register" element={<Register />} />
      <Route path="/book" element={<BookAppointment />} />

      {/* ADMIN LOGIN */}
      <Route path="/admin-login" element={<Login />} />

      {/* DOCTOR LOGIN */}
      <Route path="/doctor-login" element={<DoctorLogin />} />

      {/* ADMIN AREA */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="patients" element={<Patients />} />
        <Route path="patients/add" element={<AddPatient />} />
        <Route path="patients/edit/:id" element={<EditPatient />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="doctors/add" element={<AddDoctor />} />
        <Route path="doctors/edit/:id" element={<EditDoctor />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="appointments/edit/:id" element={<EditAppointment />} />
        <Route path="queue" element={<Queue />} />
        <Route path="statistics" element={<Statistics />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* DOCTOR DASHBOARD */}
      <Route
        path="/doctor/dashboard"
        element={
          <ProtectedRoute role="doctor">
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
