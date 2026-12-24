
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CalendarDays,
  LogOut
} from "lucide-react";

import { AuthContext } from "../context/AuthContext";

function Sidebar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: user?.role === "admin" ? "/dashboard" : "/instructor-dashboard",
      icon: LayoutDashboard
    },

    ...(user?.role === "admin"
      ? [
          {
            name: "Faculty",
            path: "/faculty",
            icon: Users
          },
          {
            name: "Courses",
            path: "/courses",
            icon: BookOpen
          },
          {
            name: "Lectures",
            path: "/lectures",
            icon: CalendarDays
          }
        ]
      : [
          {
            name: "My Lectures",
            path: "/instructor-dashboard",
            icon: CalendarDays
          }
        ])
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#2A2A2A] text-[#C0C0C0] flex flex-col">

      <div className="p-6 border-b border-[#444]">
        <h1 className="text-2xl font-bold text-white">
          Lecture<span className="text-[#E10600]">Hub</span>
        </h1>

        <p className="text-xs mt-2">
          Lecture Management
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-[#E10600] text-white"
                    : "hover:bg-[#3A3A3A] hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </nav>

      <div className="p-4 border-t border-[#444]">

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full hover:bg-[#3A3A3A] rounded-lg"
        >
          <LogOut size={19} />
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
