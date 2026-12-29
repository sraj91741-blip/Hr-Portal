
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/home';
import About from './pages/about';
import Services from './pages/services';
import Contact from './pages/contact';
import Login from './pages/login';

import Dashboard from './pages/dashboard';
import Departments from './pages/departments';
import Employees from './pages/employees';
import Leave from './pages/Leave';
import Payroll from './pages/payroll';
import Attendance from './pages/attendance';
import Recruitment from './pages/recruitment';

import Sidebar from './components/sidebar';
import Navbar from './components/navbar';
import Footer from './components/footer';

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

function AdminLayout({ children }) {
  return (
    <div className="admin-layout">
      <Sidebar />
      <main className="admin-main">
        {children}
      </main>
    </div>
  );
}

function ProtectedRoute({ children }) {
  return localStorage.getItem('hrLogin') === 'true'
    ? children
    : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>

      <Route path="/" element={
        <PublicLayout><Home /></PublicLayout>
      } />

      <Route path="/about" element={
        <PublicLayout><About /></PublicLayout>
      } />

      <Route path="/services" element={
        <PublicLayout><Services /></PublicLayout>
      } />

      <Route path="/contact" element={
        <PublicLayout><Contact /></PublicLayout>
      } />

      <Route path="/login" element={
        <PublicLayout><Login /></PublicLayout>
      } />

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <AdminLayout><Dashboard /></AdminLayout>
        </ProtectedRoute>
      } />

      <Route path="/departments" element={
        <ProtectedRoute>
          <AdminLayout><Departments /></AdminLayout>
        </ProtectedRoute>
      } />

      <Route path="/employees" element={
        <ProtectedRoute>
          <AdminLayout><Employees /></AdminLayout>
        </ProtectedRoute>
      } />

      <Route path="/attendance" element={
        <ProtectedRoute>
          <AdminLayout><Attendance /></AdminLayout>
        </ProtectedRoute>
      } />

      <Route path="/leave" element={
        <ProtectedRoute>
          <AdminLayout><Leave /></AdminLayout>
        </ProtectedRoute>
      } />

      <Route path="/payroll" element={
        <ProtectedRoute>
          <AdminLayout><Payroll /></AdminLayout>
        </ProtectedRoute>
      } />

      <Route path="/recruitment" element={
        <ProtectedRoute>
          <AdminLayout><Recruitment /></AdminLayout>
        </ProtectedRoute>
      } />

    </Routes>
  );
}

export default App;
