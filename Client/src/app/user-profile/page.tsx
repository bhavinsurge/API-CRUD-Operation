"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  gender: string;
  date_of_birth: string;
  profile_image?: string;
}

export default function UserProfile() {
  const [user, setUser] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await axios.get("http://localhost:3000/auth/users", {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        setUser(response.data);
      } catch (error) {
        console.error("Failed to fetch user data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!user) {
    return <div className="text-center mt-10 text-red-500">Failed to load user data.</div>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-5">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <div className="flex flex-col items-center">
          <img
            // src={user.profile_image || "https://via.placeholder.com/100"}
            alt="Profile"
            className="w-24 h-24 rounded-full border border-gray-300"
          />
          {/* <h2 className="text-xl font-bold mt-3">{user.name}</h2>
          <p className="text-gray-500">@{user.email}</p> */}
        </div>

        <div className="mt-6 space-y-4">
        {user.map((user) => (
            <div key={user.id}>
          <div className="flex justify-between">
            <span className="font-semibold">Mobile:</span>
            <span>{user.mobile}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Gender:</span>
            <span>{user.gender}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Date of Birth:</span>
            <span>{new Date(user.date_of_birth).toLocaleDateString()}</span>
          </div>
          </div>
          ))}
        </div>
      </div>
    </div>
  );
}
