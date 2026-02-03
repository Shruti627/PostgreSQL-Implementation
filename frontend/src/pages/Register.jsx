import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AiOutlineUser, AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import { FaUserMd } from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.role) {
      alert("Please select a role");
      return;
    }

    try {
      const res = await API.post("/register", form);
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Error registering user");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-teal-50 via-blue-50 to-purple-50">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">

  
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-teal-700 mb-2"> Registration</h1>
          <p className="text-gray-500 text-sm">
            Create a secure hospital system account
          </p>
        </div>

      
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          <div className="flex flex-col">
            <label className="text-gray-700 mb-1 font-medium">Full Name</label>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-teal-400">
              <span className="px-3 text-gray-400"><AiOutlineUser size={20} /></span>
              <input
                type="text"
                placeholder="Enter full name"
                className="p-3 flex-1 outline-none"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-gray-700 mb-1 font-medium">Email Address</label>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-teal-400">
              <span className="px-3 text-gray-400"><AiOutlineMail size={20} /></span>
              <input
                type="email"
                placeholder="Hospital email address"
                className="p-3 flex-1 outline-none"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>


          <div className="flex flex-col">
            <label className="text-gray-700 mb-1 font-medium">Password</label>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-teal-400">
              <span className="px-3 text-gray-400"><AiOutlineLock size={20} /></span>
              <input
                type="password"
                placeholder="Create a secure password"
                className="p-3 flex-1 outline-none"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
          </div>

  
          <div className="flex flex-col">
            <label className="text-gray-700 mb-1 font-medium">Professional Role</label>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-teal-400">
              <span className="px-3 text-gray-400"><FaUserMd size={18} /></span>
              <select
                className="p-3 flex-1 outline-none bg-transparent"
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
                required
              >
                <option value="">Select Role</option>
                <option value="doctor">Doctor</option>
                <option value="physicist">Physicist</option>
                <option value="oncologist">Oncologist</option>
                <option value="technician">Technician</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="bg-teal-600 text-white font-semibold p-4 rounded-xl hover:bg-teal-500 transition"
          >
            Create Account
          </button>
        </form>

       
        <div className="mt-8 text-center text-gray-400 text-xs">
          Already have an account?{" "}
          <span 
            onClick={() => navigate("/login")} 
            className="text-teal-600 cursor-pointer hover:underline"
          >
            Login here
          </span>
          <br />
          &copy;    © 2026 Hospital Role-Based Access Control System
        </div>
      </div>
    </div>
  );
}
