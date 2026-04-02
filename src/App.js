import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Clients from "./pages/Clients";
import Dashboard from "./pages/Dashboard";

function PlaceholderPage({ title }) {
  return (
    <div>
      <h1>{title}</h1>
      <p>This section is coming soon.</p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="clients" element={<Clients />} />
        <Route path="appointments" element={<PlaceholderPage title="Appointments" />} />
        <Route path="inventory" element={<PlaceholderPage title="Inventory" />} />
        <Route path="billing" element={<PlaceholderPage title="Billing" />} />
      </Route>
    </Routes>
  );
}

export default App;

