import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';

// Layouts
import ClientLayout from './layouts/ClientLayout';
import AdminLayout from './layouts/AdminLayout';

// Client Pages
import Home from './pages/client/Home';
import PropertyDetails from './pages/client/PropertyDetails';
import ClientProperties from './pages/client/Properties';
import About from './pages/client/About';
import ListProperty from './pages/client/ListProperty';
import SpotlightProperty from './pages/client/SpotlightProperty';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import Leads from './pages/admin/Leads';
import Properties from './pages/admin/Properties';
import Settings from './pages/admin/Settings';

// Auth Components
import Login from './pages/admin/Login';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Utility Pages
import NotFound from './pages/client/NotFound';
import LoadingPage from './components/client/LoadingPage';
import { useSettings } from './context/SettingsContext';

function AppRoutes() {
  const { isLoading } = useSettings();
  if (isLoading) return <LoadingPage />;

  return (
        <Routes>
          {/* Client Routes */}
          <Route path="/" element={<ClientLayout />}>
          <Route index element={<Home />} />
          <Route path="properties" element={<ClientProperties />} />
          <Route path="property/:id" element={<PropertyDetails />} />
          <Route path="about" element={<About />} />
          <Route path="list-property" element={<ListProperty />} />
          <Route path="spotlight-property" element={<SpotlightProperty />} />
        </Route>

        {/* Admin Login Route (Separate from AdminLayout) */}
        <Route path="/secure-panel/login" element={<Login />} />

        {/* Protected Admin Routes */}
        <Route
          path="/secure-panel"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/secure-panel/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="leads" element={<Leads />} />
          <Route path="properties" element={<Properties />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* 404 Catch-All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    );
}

function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <AppRoutes />
      </SettingsProvider>
    </BrowserRouter>
  );
}

export default App;