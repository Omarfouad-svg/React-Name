import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      setUsers(res.data);
      setFilteredUsers(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const sortByName = () => {
    const sorted = [...filteredUsers].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    setFilteredUsers(sorted);
  };

  const sortByCompany = () => {
    const sorted = [...filteredUsers].sort((a, b) =>
      a.company.name.localeCompare(b.company.name)
    );
    setFilteredUsers(sorted);
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center p-6 transition-all ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-800"
      }`}
    >
      {/* 🧭 Navbar */}
      <div className="flex justify-between items-center w-full max-w-5xl mb-8">
        <h1 className="text-3xl font-bold text-purple-500">
          💻 Users Directory
        </h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* 🔍 Search + Sort */}
      <div className="flex flex-wrap gap-3 mb-8 w-full max-w-3xl justify-center">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`flex-1 min-w-[220px] px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 ${
            darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white"
          }`}
        />
        <button
          onClick={fetchUsers}
          className="bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition"
        >
          ↻ Refresh
        </button>
        <button
          onClick={sortByName}
          className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition"
        >
          🔤 Sort by Name
        </button>
        <button
          onClick={sortByCompany}
          className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition"
        >
          🏢 Sort by Company
        </button>
      </div>

      {/* ⏳ Loading */}
      {loading ? (
        <div className="flex justify-center items-center mt-20">
          <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div
                key={user.id}
                onClick={() => setSelectedUser(user)}
                className={`cursor-pointer rounded-2xl p-5 border transition hover:scale-[1.02] ${
                  darkMode
                    ? "bg-gray-800 border-gray-700 hover:shadow-purple-900"
                    : "bg-white border-gray-200 hover:shadow-lg"
                }`}
              >
                <h2 className="text-xl font-semibold mb-1">{user.name}</h2>
                <p className="text-gray-400">{user.email}</p>
                <p className="text-gray-500 text-sm">{user.phone}</p>
                <p className="text-sm text-gray-400 mt-2">
                  🏢 {user.company.name}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-lg text-center col-span-full">
              😕 No users found
            </p>
          )}
        </div>
      )}

      {/* 🪟 User Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div
            className={`p-6 rounded-2xl w-96 shadow-lg relative ${
              darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"
            }`}
          >
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-xl"
            >
              ✖
            </button>
            <h2 className="text-2xl font-bold mb-2">{selectedUser.name}</h2>
            <p className="mb-1">📧 {selectedUser.email}</p>
            <p className="mb-1">📞 {selectedUser.phone}</p>
            <p className="mb-1">🏢 {selectedUser.company?.name}</p>
            <p className="text-sm text-gray-400">
              📍 {selectedUser.address?.city}, {selectedUser.address?.street}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
