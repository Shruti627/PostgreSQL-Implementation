import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DoctorDashboard from "./pages/DoctorDashboard";
import PhysicistDashboard from "./pages/PhysicistDashboard";
import OncologistDashboard from "./pages/OncologistDashboard";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        
        <Route 
          path="/doctor" 
          element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/physicist" 
          element={
            <ProtectedRoute allowedRole="physicist">
              <PhysicistDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/oncologist" 
          element={
            <ProtectedRoute allowedRole="oncologist">
              <OncologistDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/technician" 
          element={
            <ProtectedRoute allowedRole="technician">
              <TechnicianDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
