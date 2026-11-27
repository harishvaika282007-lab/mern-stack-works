import Navbar from "../../components/Navbar.jsx";


function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="flex">
        
        {/* Sidebar */}
        <div className="w-64 h-screen bg-slate-800 text-white p-4">
          <ul className="space-y-4">
            <li>Dashboard</li>
            <li>Tasks</li>
            <li>Users</li>
            <li>Reports</li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <h1 className="text-3xl font-bold">
            Welcome to Dashboard
          </h1>
        </div>

      </div>
    </>
  );
}

export default Dashboard;