
import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

import {
  Plus,
  Search,
  CalendarDays,
  Clock
} from "lucide-react";

function Lectures() {
  const [lectures, setLectures] = useState([]);
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    topic: "",
    course: "",
    instructor: "",
    lectureDate: "",
    startTime: "",
    endTime: ""
  });

  // Fetch Courses, Instructors and Lectures
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [lectureRes, courseRes, instructorRes] =
        await Promise.all([
          api.get("/lectures"),
          api.get("/courses"),
          api.get("/instructors")
        ]);

      setLectures(lectureRes.data.lectures);
      setCourses(courseRes.data.courses);
      setInstructors(instructorRes.data.instructors);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load scheduling data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Schedule Lecture
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await api.post("/lectures", formData);

      setMessage(response.data.message);

      setFormData({
        topic: "",
        course: "",
        instructor: "",
        lectureDate: "",
        startTime: "",
        endTime: ""
      });

      setShowForm(false);

      await fetchData();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to schedule lecture."
      );
    } finally {
      setSaving(false);
    }
  };

  // Search Lectures
  const filteredLectures = lectures.filter((lecture) =>
    lecture.topic?.toLowerCase().includes(search.toLowerCase()) ||
    lecture.course?.name?.toLowerCase().includes(search.toLowerCase()) ||
    lecture.instructor?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 min-w-0">

        <Navbar />

        <main className="p-8">

          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">

            <div>
              <h1 className="text-2xl font-bold text-[#2A2A2A]">
                Lecture Scheduling
              </h1>

              <p className="text-gray-500 mt-1">
                Schedule and manage your lectures.
              </p>
            </div>

            <button
              onClick={() => {
                setShowForm(!showForm);
                setMessage("");
                setError("");
              }}
              className="flex items-center justify-center gap-2 bg-[#E10600] text-white px-5 py-3 rounded-lg hover:bg-red-700"
            >
              <Plus size={19} />
              Schedule Lecture
            </button>

          </div>

          {message && (
            <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-5">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-5">
              {error}
            </div>
          )}

          {/* Schedule Form */}
          {showForm && (
            <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">

              <h2 className="text-lg font-semibold mb-5">
                Schedule New Lecture
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <input
                    type="text"
                    name="topic"
                    placeholder="Lecture Topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className="border p-3 rounded-lg outline-none"
                    required
                  />

                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="border p-3 rounded-lg outline-none"
                    required
                  >
                    <option value="">Select Course</option>

                    {courses.map((course) => (
                      <option key={course._id} value={course._id}>
                        {course.name}
                      </option>
                    ))}
                  </select>

                  <select
                    name="instructor"
                    value={formData.instructor}
                    onChange={handleChange}
                    className="border p-3 rounded-lg outline-none"
                    required
                  >
                    <option value="">Select Instructor</option>

                    {instructors.map((instructor) => (
                      <option key={instructor._id} value={instructor._id}>
                        {instructor.name}
                      </option>
                    ))}
                  </select>

                  <input
                    type="date"
                    name="lectureDate"
                    value={formData.lectureDate}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    className="border p-3 rounded-lg outline-none"
                    required
                  />

                  <input
                    type="time"
                    name="startTime"
                    value={formData.startTime}
                    onChange={handleChange}
                    className="border p-3 rounded-lg outline-none"
                    required
                  />

                  <input
                    type="time"
                    name="endTime"
                    value={formData.endTime}
                    onChange={handleChange}
                    min={formData.startTime || undefined}
                    className="border p-3 rounded-lg outline-none"
                    required
                  />

                </div>

                <div className="flex gap-3 mt-5">

                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-[#E10600] text-white px-5 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Lecture"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="border px-5 py-2 rounded-lg"
                  >
                    Cancel
                  </button>

                </div>

              </form>
            </div>
          )}

          {/* Search */}
          <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6">

            <div className="flex items-center gap-3 border rounded-lg px-3 py-2 max-w-md">

              <Search size={19} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search lectures..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full outline-none text-sm"
              />

            </div>

          </div>

          {/* Scheduled Lectures */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">

            <div className="p-5 border-b">
              <h2 className="font-semibold text-[#2A2A2A]">
                Scheduled Lectures
              </h2>
            </div>

            {loading ? (

              <p className="p-8 text-center text-gray-500">
                Loading lectures...
              </p>

            ) : filteredLectures.length === 0 ? (

              <div className="p-12 text-center">

                <CalendarDays
                  size={40}
                  className="mx-auto text-gray-400"
                />

                <h3 className="font-semibold mt-4">
                  No Lectures Scheduled
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Schedule your first lecture to see it here.
                </p>

              </div>

            ) : (

              <div className="divide-y">

                {filteredLectures.map((lecture) => {

                  const today = new Date().toLocaleDateString("en-CA");

                  const status =
                    lecture.lectureDate < today
                      ? "Completed"
                      : lecture.lectureDate === today
                      ? "Today"
                      : "Upcoming";

                  return (
                    <div
                      key={lecture._id}
                      className="p-5 flex flex-col md:flex-row justify-between gap-4"
                    >

                      <div>

                        <h3 className="font-semibold text-[#2A2A2A]">
                          {lecture.topic}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {lecture.course?.name || "Course unavailable"}
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          Instructor: {lecture.instructor?.name || "N/A"}
                        </p>

                        <span className={`inline-block mt-3 text-xs px-3 py-1 rounded-full ${
                          status === "Completed"
                            ? "bg-gray-100 text-gray-600"
                            : status === "Today"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}>
                          {status}
                        </span>

                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">

                        <span className="flex items-center gap-2">
                          <CalendarDays size={17} />
                          {lecture.lectureDate}
                        </span>

                        <span className="flex items-center gap-2">
                          <Clock size={17} />
                          {lecture.startTime} - {lecture.endTime}
                        </span>

                      </div>

                    </div>
                  );
                })}

              </div>

            )}

          </div>

        </main>
      </div>
    </div>
  );
}

export default Lectures;
