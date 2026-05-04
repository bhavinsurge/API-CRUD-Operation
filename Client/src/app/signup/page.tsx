"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signup } from "@/services/auth";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("");
  const [date_of_birth, setDateOfBirth] = useState<any>("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await signup(name, email, password, mobile, gender, date_of_birth);
      router.push("/login");
    } catch (err) {
      // setError(typeof err === "string" ? err : "An unexpected error occurred");
      toast.error(typeof err === "string" ? err : "An unexpected error occurred");
    }
  };

  return (
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/50"></div>
      <motion.form
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md p-8 rounded-2xl shadow-lg border border-white/30 bg-white/10 backdrop-blur-xl"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Sign Up
        </h2>
        {error && <p className="text-red-500 text-center">{error}</p>}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-200 focus:ring focus:ring-blue-300 focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-200 focus:ring focus:ring-blue-300 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-200 focus:ring focus:ring-blue-300 focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Mobile"
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-200 focus:ring focus:ring-blue-300 focus:outline-none"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />
          <select
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white focus:ring focus:ring-blue-300 focus:outline-none"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            required
          >
            <option value="" disabled>
              Select Gender
            </option>
            <option className="text-black" value="male">
              Male
            </option>
            <option className="text-black" value="female">
              Female
            </option>
            <option className="text-black" value="other">
              Other
            </option>
          </select>
          <input
            type="date"
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-200 focus:ring focus:ring-blue-300 focus:outline-none"
            value={date_of_birth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            required
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-6 bg-blue-500 text-white p-3 rounded-lg font-semibold hover:bg-blue-600 transition"
          type="submit"
        >
          Signup
        </motion.button>
        <p className="text-sm text-center text-white mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-300 hover:underline">
            Log In
          </a>
        </p>
      </motion.form>
    </div>
  );
}
