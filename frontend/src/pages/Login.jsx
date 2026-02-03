import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AiOutlineMail, AiOutlineLock } from "react-icons/ai";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login", form);
      alert(res.data.message);

      localStorage.setItem("role", res.data.role);
      localStorage.setItem("username", res.data.username);

      switch (res.data.role) {
        case "doctor": navigate("/doctor"); break;
        case "physicist": navigate("/physicist"); break;
        case "oncologist": navigate("/oncologist"); break;
        case "technician": navigate("/technician"); break;
        default: navigate("/"); break;
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-teal-50 via-blue-50 to-purple-50 px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-teal-700 mb-2">Login</h1>
          <p className="text-gray-500 text-sm">Secure access for hospital staff and patients</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {/* Email Field */}
          <div className="flex flex-col">
            <label className="text-gray-700 mb-1 font-medium text-sm">Email</label>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-teal-400 transition">
              <span className="px-3 text-gray-400"><AiOutlineMail size={18} /></span>
              <input
                type="email"
                placeholder="Enter your hospital email"
                className="p-2.5 flex-1 rounded-r-lg outline-none text-sm"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>


          <div className="flex flex-col">
            <label className="text-gray-700 mb-1 font-medium text-sm">Password</label>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-teal-400 transition">
              <span className="px-3 text-gray-400"><AiOutlineLock size={18} /></span>
              <input
                type="password"
                placeholder="Enter your password"
                className="p-2.5 flex-1 rounded-r-lg outline-none text-sm"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
          </div>

     
          <div className="flex items-center justify-between text-gray-500 text-xs">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={e => setForm({ ...form, remember: e.target.checked })}
                className="accent-teal-500"
              />
              Remember Me
            </label>
            <a href="/forgot-password" className="hover:underline text-teal-600">
              Forgot Password?
            </a>
          </div>

          
          <button
            type="submit"
            className="bg-teal-600 text-white font-semibold p-3 rounded-xl hover:bg-teal-500 transition"
          >
            Login
          </button>
        </form>

       
        <div className="mt-6 text-center text-gray-500 text-sm">
          Don’t have an account?{" "}
          <span 
            onClick={() => navigate("/register")}
            className="text-teal-600 font-medium cursor-pointer hover:underline"
          >
            Register here
          </span>
        </div>

      
        <div className="mt-4 text-center text-gray-400 text-xs">
          &copy;    © 2026 Hospital Role-Based Access Control System
        </div>
      </div>
    </div>
  );
}
