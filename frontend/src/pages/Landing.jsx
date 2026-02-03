import { useNavigate } from "react-router-dom";
import { FaHospitalSymbol, FaUserMd, FaUserPlus } from "react-icons/fa";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-teal-50 via-blue-50 to-purple-50 px-6">
      <div className="text-center max-w-2xl">

        
        <div className="flex justify-center mb-6 text-teal-600">
          <FaHospitalSymbol size={60} />
        </div>

        
        <h1 className="text-4xl md:text-5xl font-bold text-teal-800 mb-4">
          Hospital RBAC System
        </h1>

        
        <p className="text-gray-600 text-lg mb-10">
          Secure role-based access for doctors, staff, and hospital professionals
        </p>


        <div className="flex flex-col sm:flex-row justify-center gap-5">
          <button
            onClick={() => navigate("/login")}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-teal-600 text-white rounded-xl text-lg font-semibold hover:bg-teal-500 transition shadow-md"
          >
            <FaUserMd /> Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl text-lg font-semibold hover:bg-blue-500 transition shadow-md"
          >
            <FaUserPlus /> Register
          </button>
        </div>

        
        <div className="mt-12 text-gray-400 text-sm">
          &copy;    © 2026 Hospital Role-Based Access Control System
        </div>
      </div>
    </div>
  );
}
