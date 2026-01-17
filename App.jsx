import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const STORAGE_KEY = "users-data";

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", website: "" });
  const [editId, setEditId] = useState(null);

  // 🔹 LOAD DATA (localStorage → API fallback)
  useEffect(() => {
    const savedUsers = localStorage.getItem(STORAGE_KEY);

    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => {
          setUsers(data);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        });
    }
  }, []);

  // 🔹 SAVE TO LOCAL STORAGE WHEN USERS CHANGE
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function addUser() {
    if (!form.name || !form.email || !form.website) {
      toast.error("All fields are required");
      return;
    }

    const newUser = {
      id: Date.now(),
      ...form
    };

    setUsers([...users, newUser]);
    setForm({ name: "", email: "", website: "" });
    toast.success("User added");
  }

  function editUser(user) {
    setEditId(user.id);
    setForm(user);
  }

  function updateUser() {
    setUsers(users.map(u => (u.id === editId ? form : u)));
    setEditId(null);
    setForm({ name: "", email: "", website: "" });
    toast.success("User updated");
  }

  function deleteUser(id) {
    setUsers(users.filter(u => u.id !== id));
    toast.success("User deleted");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Toaster position="top-right" />

      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-semibold text-gray-800">
            User Management Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Manage users with create, update and delete actions
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">

        {/* FORM */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-medium mb-4">
            {editId ? "Edit User" : "Add New User"}
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="border rounded-lg px-4 py-2"
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="border rounded-lg px-4 py-2"
            />
            <input
              name="website"
              value={form.website}
              onChange={handleChange}
              placeholder="Website"
              className="border rounded-lg px-4 py-2"
            />

            {editId ? (
              <button
                onClick={updateUser}
                className="bg-blue-600 text-white rounded-lg"
              >
                Update User
              </button>
            ) : (
              <button
                onClick={addUser}
                className="bg-green-600 text-white rounded-lg"
              >
                Add User
              </button>
            )}
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Email</th>
                <th className="px-6 py-4 text-left">Website</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-t">
                  <td className="px-6 py-4">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">{user.website}</td>
                  <td className="px-6 py-4 text-center space-x-2">
                    <button
                      onClick={() => editUser(user)}
                      className="bg-yellow-400 px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteUser(user.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}
