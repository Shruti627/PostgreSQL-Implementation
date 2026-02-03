export default function TechnicianDashboard() {
  const username = localStorage.getItem("username");

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-900 mb-4">
        Welcome, {username}!
      </h1>
      <p className="text-lg text-gray-700">
        Technician Dashboard
      </p>
    </div>
  );
}
