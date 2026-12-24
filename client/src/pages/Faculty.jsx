
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Plus, Search, Users } from "lucide-react";

function Faculty() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 min-w-0">
        <Navbar />

        <main className="p-8">

          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-[#2A2A2A]">
                Faculty Management
              </h1>
              <p className="text-gray-500 mt-1">
                Manage your faculty members.
              </p>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center justify-center gap-2 bg-[#E10600] text-white px-5 py-3 rounded-lg hover:bg-red-700"
            >
              <Plus size={19} />
              Add Faculty
            </button>
          </div>

          {showForm && (
            <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
              <h2 className="text-lg font-semibold mb-5">
                Add New Faculty
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Faculty Name"
                  className="border p-3 rounded-lg outline-none"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="border p-3 rounded-lg outline-none"
                />

                <input
                  type="text"
                  placeholder="Specialization"
                  className="border p-3 rounded-lg outline-none"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="border p-3 rounded-lg outline-none"
                />
              </div>

              <div className="flex gap-3 mt-5">
                <button className="bg-[#E10600] text-white px-5 py-2 rounded-lg">
                  Save Faculty
                </button>

                <button
                  onClick={() => setShowForm(false)}
                  className="border px-5 py-2 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6">
            <div className="flex items-center gap-3 border rounded-lg px-3 py-2 max-w-md">
              <Search size={19} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search faculty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <Users size={40} className="mx-auto text-gray-400" />

            <h2 className="text-lg font-semibold text-[#2A2A2A] mt-4">
              No Faculty Members Yet
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Add faculty members to manage your instructors.
            </p>
          </div>

        </main>
      </div>
    </div>
  );
}

export default Faculty;
