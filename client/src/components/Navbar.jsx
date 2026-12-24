
import { Bell, Search, UserCircle } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const { user } = useContext(AuthContext);

  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">

      <div>
        <h2 className="text-xl font-semibold text-[#2A2A2A]">
          Admin Panel
        </h2>

        <p className="text-sm text-gray-500">
          Manage your lecture activities
        </p>
      </div>

      <div className="flex items-center gap-6">

        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-lg">
          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-2 w-36 text-sm"
          />
        </div>

        <button className="relative text-[#2A2A2A]">
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={32} className="text-[#2A2A2A]" />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#2A2A2A]">
              {user?.name || "Admin"}
            </p>

            <p className="text-xs text-gray-500 capitalize">
              {user?.role || "Administrator"}
            </p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
