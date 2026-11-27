import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

function DashboardLayout() {
  return (
    <div>
      <header>
        <h2>Student workspace</h2>
      </header>
      <Navbar name="Student" />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
