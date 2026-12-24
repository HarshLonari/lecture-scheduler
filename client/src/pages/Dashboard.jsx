
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  Users,
  BookOpen,
  CalendarDays,
  GraduationCap,
  LogOut
} from "lucide-react";

import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const stats = [
    {
      title: "Total Faculty",
      value: "0",
      icon: Users
    },
    {
      title: "Total Courses",
      value: "0",
      icon: BookOpen
    },
    {
      title: "Total Lectures",
      value: "0",
      icon: CalendarDays
    },
    {
      title: "Total Students",
      value: "0",
      icon: GraduationCap
    }
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 min-w-0">

        <Navbar />

        <main className="p-8">

          <div className="mb-8 flex justify-between items-center">

            <div>
              <h1 className="text-2xl font-bold text-[#2A2A2A]">
                Dashboard
              </h1>

              <p className="text-gray-500 mt-1">
                Overview of your lecture management system.
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>

          {/* Statistics */}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white p-6 rounded-lg border border-gray-200"
                >

                  <div className="flex justify-between items-center">

                    <div>
                      <p className="text-sm text-gray-500">
                        {item.title}
                      </p>

                      <h2 className="text-3xl font-bold text-[#2A2A2A] mt-3">
                        {item.value}
                      </h2>
                    </div>

                    <div className="bg-red-50 p-3 rounded-lg">
                      <Icon size={24} color="#E10600" />
                    </div>

                  </div>

                </div>
              );
            })}

          </div>

          {/* Recent Activity */}

          <div className="bg-white mt-8 p-6 rounded-lg border border-gray-200">

            <h2 className="text-lg font-semibold text-[#2A2A2A]">
              Recent Activity
            </h2>

            <p className="text-gray-500 text-sm mt-3">
              No recent activities available.
            </p>

          </div>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
