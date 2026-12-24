
import { useState, useEffect, useContext } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import { CalendarDays, BookOpen } from "lucide-react";

function InstructorDashboard() {
  const { user } = useContext(AuthContext);

  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const response = await api.get("/lectures/my-lectures");

        setLectures(response.data.lectures);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to fetch lectures."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLectures();
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const upcomingLectures = lectures.filter(
    (lecture) => lecture.lectureDate >= today
  );

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 min-w-0">

        <Navbar />

        <main className="p-8">

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#2A2A2A]">
              Welcome, {user?.name}
            </h1>

            <p className="text-gray-500 mt-1">
              Manage your assigned lectures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">
                    Total Lectures
                  </p>

                  <h2 className="text-3xl font-bold mt-3">
                    {lectures.length}
                  </h2>
                </div>

                <BookOpen size={28} className="text-[#E10600]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">
                    Upcoming Lectures
                  </p>

                  <h2 className="text-3xl font-bold mt-3">
                    {upcomingLectures.length}
                  </h2>
                </div>

                <CalendarDays size={28} className="text-[#E10600]" />
              </div>
            </div>

          </div>

          <div className="bg-white mt-8 rounded-lg border border-gray-200">

            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold">
                My Scheduled Lectures
              </h2>
            </div>

            {loading ? (
              <p className="p-6 text-gray-500">
                Loading lectures...
              </p>
            ) : error ? (
              <p className="p-6 text-red-600">{error}</p>
            ) : lectures.length === 0 ? (
              <p className="p-6 text-gray-500">
                No lectures assigned yet.
              </p>
            ) : (
              <div className="divide-y">

                {lectures.map((lecture) => (
                  <div
                    key={lecture._id}
                    className="p-6"
                  >
                    <h3 className="font-semibold text-[#2A2A2A]">
                      {lecture.course?.name || "Course unavailable"}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      Level: {lecture.course?.level || "N/A"}
                    </p>

                    <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                      <CalendarDays size={16} />
                      {lecture.lectureDate}
                    </p>
                  </div>
                ))}

              </div>
            )}

          </div>

        </main>
      </div>
    </div>
  );
}

export default InstructorDashboard;
