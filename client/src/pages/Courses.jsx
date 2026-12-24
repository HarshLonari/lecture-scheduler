
import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

import {
  Plus,
  Search,
  BookOpen
} from "lucide-react";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    level: "",
    description: "",
    image: ""
  });

  // Fetch Courses
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/courses");

      setCourses(response.data.courses);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to fetch courses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add Course
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await api.post("/courses", formData);

      setMessage(response.data.message);

      setFormData({
        name: "",
        level: "",
        description: "",
        image: ""
      });

      setShowForm(false);

      await fetchCourses();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to add course."
      );
    } finally {
      setSaving(false);
    }
  };

  // Search Courses
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 min-w-0">

        <Navbar />

        <main className="p-8">

          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">

            <div>
              <h1 className="text-2xl font-bold text-[#2A2A2A]">
                Course Management
              </h1>

              <p className="text-gray-500 mt-1">
                Manage courses and their details.
              </p>
            </div>

            <button
              onClick={() => {
                setShowForm(!showForm);
                setError("");
                setMessage("");
              }}
              className="flex items-center justify-center gap-2 bg-[#E10600] text-white px-5 py-3 rounded-lg hover:bg-red-700"
            >
              <Plus size={19} />
              Add Course
            </button>

          </div>

          {/* Messages */}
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

          {/* Add Course Form */}
          {showForm && (
            <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">

              <h2 className="text-lg font-semibold mb-5">
                Add New Course
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <input
                    type="text"
                    name="name"
                    placeholder="Course Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border p-3 rounded-lg outline-none"
                    required
                  />

                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className="border p-3 rounded-lg outline-none"
                    required
                  >
                    <option value="">Select Course Level</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>

                  <input
                    type="url"
                    name="image"
                    placeholder="Course Image URL"
                    value={formData.image}
                    onChange={handleChange}
                    className="border p-3 rounded-lg outline-none md:col-span-2"
                    required
                  />

                  <textarea
                    name="description"
                    placeholder="Course Description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className="border p-3 rounded-lg outline-none md:col-span-2"
                    required
                  />

                </div>

                <div className="flex gap-3 mt-5">

                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-[#E10600] text-white px-5 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Course"}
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
                placeholder="Search courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full outline-none text-sm"
              />

            </div>

          </div>

          {/* Course List */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">

            <div className="p-5 border-b">
              <h2 className="font-semibold text-[#2A2A2A]">
                Available Courses ({filteredCourses.length})
              </h2>
            </div>

            {loading ? (

              <p className="p-8 text-center text-gray-500">
                Loading courses...
              </p>

            ) : filteredCourses.length === 0 ? (

              <div className="p-12 text-center">

                <BookOpen size={40} className="mx-auto text-gray-400" />

                <h2 className="text-lg font-semibold text-[#2A2A2A] mt-4">
                  No Courses Available
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Add your first course to get started.
                </p>

              </div>

            ) : (

              <div className="divide-y">

                {filteredCourses.map((course) => (

                  <div
                    key={course._id}
                    className="p-5 flex flex-col sm:flex-row gap-5"
                  >

                    <img
                      src={course.image}
                      alt={course.name}
                      className="w-full sm:w-32 h-24 object-cover rounded-lg"
                    />

                    <div className="flex-1">

                      <h3 className="font-semibold text-[#2A2A2A]">
                        {course.name}
                      </h3>

                      <span className="inline-block mt-2 text-xs bg-gray-100 px-3 py-1 rounded-full">
                        {course.level}
                      </span>

                      <p className="text-sm text-gray-500 mt-2">
                        {course.description}
                      </p>

                    </div>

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

export default Courses;
