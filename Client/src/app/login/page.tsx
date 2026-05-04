"use client";
import { useContext, useState } from "react";
import { AuthContext } from "@/context/AuthContext";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { loginUser }: any = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginUser(email, password);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[url('/background.jpg')] bg-cover bg-center">
      {error && <p className="text-red-500">{error}</p>}

      <motion.form
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        onSubmit={handleSubmit}
        className="max-w-md w-full p-8 rounded-2xl border border-white/20 backdrop-blur-xl bg-transparent text-white shadow-lg"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            className="w-full p-3 border border-white/30 rounded-lg bg-transparent text-white focus:ring focus:ring-blue-200 placeholder-white"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-white/30 rounded-lg bg-transparent text-white focus:ring focus:ring-blue-200 placeholder-white"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          className="w-full mt-6 relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-white rounded-lg group bg-gradient-to-br from-[#627887] to-[#161b22] group-hover:from-[#627887] group-hover:to-[#161b22] hover:text-white focus:ring-4 focus:outline-none focus:ring-green-200"
          type="submit"
        >
          <span className="w-full relative px-5 py-2.5 transition-all ease-in duration-75 bg-transparent rounded-md group-hover:bg-transparent">
            Login
          </span>
        </button>

        <p className="text-lg text-center mt-4 font-medium">
          Already have an account?....
          <a href="/signup" className="text-sky-400 hover:underline">
            Sign up
          </a>
        </p>
      </motion.form>
    </div>
  );
}
