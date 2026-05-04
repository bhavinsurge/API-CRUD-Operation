"use client";

import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { AuthContext } from "@/context/AuthContext";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  mobile: string;
  gender: string;
  date_of_birth: string;
}

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { logout }: any = useContext(AuthContext);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      const fetchUsers = async () => {
        try {
          const response = await axios.get("http://localhost:3000/auth/users", {
            withCredentials: true,
          });
          setUsers(response.data);
          toast.success("Ussr Login SucessFully");
        } catch (err) {
          // setError("Failed to fetch users.");
          toast.error("Failed to fetch users.");
        }
      };
      fetchUsers();
    }
  }, []);

  const deleteUser = async (id: string) => {
    try {
      await axios.delete(`http://localhost:3000/auth/users/${id}`, {
        withCredentials: true,
      });
      setUsers(users.filter((user) => user.id !== id));
      toast.success("Ussr Deleted SucessFully");
    } catch (error) {
      toast.error("Failed to delete user.");
    }
  };

  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const closeEditModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;

    try {
      await axios.put(`http://localhost:3000/auth/users/${selectedUser.id}`, selectedUser, {
        withCredentials: true,
      });

      setUsers(users.map((u) => (u.id === selectedUser.id ? selectedUser : u)));
      closeEditModal();
      toast.success("User Updated SucessFully");
    } catch (error) {
      setError("Failed to update user.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[url('/background.jpg')] bg-cover bg-center p-5">
      <motion.div 
        initial={{ y: -50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 w-full flex justify-between items-center p-5 bg-black bg-opacity-50 backdrop-blur-md z-10"
      >
        <h1 className="text-3xl font-bold text-white">User Management</h1>
        <button 
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl font-bold text-white mb-8 mt-20"
      >
        Users List
      </motion.h1>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-500 bg-white p-2 rounded mb-4"
        >
          {error}
        </motion.p>
      )}

      <motion.table
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="border border-white/20 bg-transparent backdrop-blur-xl shadow-lg rounded-lg text-white w-full max-w-6xl"
      >
        <thead>
          <tr className="bg-white/10 text-white">
            <th className="p-3">ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Mobile</th>
            <th className="p-3">Gender</th>
            <th className="p-3">Date of Birth</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <motion.tr
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="border-b border-white/20 hover:bg-white/10"
            >
              <td className="p-3 text-center">{user.id}</td>
              <td className="p-3 text-center">{user.name}</td>
              <td className="p-3 text-center">{user.email}</td>
              <td className="p-3 text-center">{user.mobile}</td>
              <td className="p-3 text-center">{user.gender}</td>
              <td className="p-3 text-center">
                {new Date(user.date_of_birth).toLocaleDateString()}
              </td>
              <td className="p-3 text-center flex justify-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => openEditModal(user)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Update
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteUser(user.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </motion.button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </motion.table>

      {/* Edit Form */}
      {isModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white text-black p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <form onSubmit={handleUpdate}>
              <input
                type="text"
                name="name"
                value={selectedUser.name}
                onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                className="w-full p-2 border rounded mb-2"
                placeholder="Name"
              />
              <input
                type="email"
                name="email"
                value={selectedUser.email}
                onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                className="w-full p-2 border rounded mb-2"
                placeholder="Email"
              />
              <input
                type="text"
                name="mobile"
                value={selectedUser.mobile}
                onChange={(e) => setSelectedUser({ ...selectedUser, mobile: e.target.value })}
                className="w-full p-2 border rounded mb-2"
                placeholder="Mobile"
              />
              <input
                type="text"
                name="gender"
                value={selectedUser.gender}
                onChange={(e) => setSelectedUser({ ...selectedUser, gender: e.target.value })}
                className="w-full p-2 border rounded mb-2"
                placeholder="Gender"
              />
              <input
                type="date"
                name="date_of_birth"
                value={selectedUser.date_of_birth}
                onChange={(e) => setSelectedUser({ ...selectedUser, date_of_birth: e.target.value })}
                className="w-full p-2 border rounded mb-2"
              />
              <div className="flex justify-between">
                <button type="button" onClick={closeEditModal} className="bg-gray-500 text-white px-4 py-2 rounded-lg">
                  Cancel
                </button>
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={logout}
        className="mt-6 bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-700 transition"
      >
        Logout
      </motion.button> */}
    </div>
  );
}