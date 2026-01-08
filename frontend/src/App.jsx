import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';

import Dashboard from './pages/Dashboard';
import PublicTrainings from './pages/PublicTrainings';
import AdminTrainings from './pages/AdminTrainings';
import AdminTrainers from './pages/AdminTrainers';
import AdminCompanies from './pages/AdminCompanies';
import TrainingForm from './pages/TrainingForm';
import TrainerForm from './pages/TrainerForm';
import CompanyForm from './pages/CompanyForm';
import DashboardHome from './pages/DashboardHome';
import HomePage from './pages/HomePage';
import BecomeTrainer from './pages/BecomeTrainer';

function App() {
  return (
    <Routes>
      {/* Public Routes - Wrapped in Layout (with Navbar) */}
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/trainings" element={<PublicTrainings />} />
        <Route path="/become-trainer" element={<BecomeTrainer />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected Dashboard Routes - NOT wrapped in Layout to avoid double nav */}
      <Route element={<ProtectedRoute allowedRoles={['Admin', 'Assistant', 'Formateur']} />}>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<DashboardHome />} />
          <Route path="trainings" element={<AdminTrainings />} />
          <Route path="trainings/new" element={<TrainingForm />} />
          <Route path="trainings/edit/:id" element={<TrainingForm />} />

          <Route path="trainers" element={<AdminTrainers />} />
          <Route path="trainers/new" element={<TrainerForm />} />
          <Route path="trainers/edit/:id" element={<TrainerForm />} />

          <Route path="companies" element={<AdminCompanies />} />
          <Route path="companies/new" element={<CompanyForm />} />
          <Route path="companies/edit/:id" element={<CompanyForm />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
