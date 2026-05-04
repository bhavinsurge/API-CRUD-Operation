"use client";
import { createContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/auth";
import { toast } from "react-toastify";

export const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState(null);
  const router = useRouter();
  
  const loginUser = async (email: string, password: string) => {
    try {
      const data = await login(email, password);
      localStorage.setItem("token", data.accessToken);
      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/users");
    } catch(error) {
      // alert("Invalid credentials");
      toast.error("Invalid credentials")
    }
  };
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
