import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = 'http://localhost:3000/auth';

export const login = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data || 'Login failed';
    }
    // throw 'An unexpected error occurred';
    toast.error("An unexpected error occurred")
  }
};

export const signup = async (name: string, email: string, password: string, mobile:string, gender:string, date_of_birth:Date) => {
  try {
    const response = await axios.post(`${API_URL}/register`, {name, email, password, mobile, gender,date_of_birth});
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data || 'Signup failed';
    }
    throw 'An unexpected error occurred';
  }
};

export const fetchUsers = async () => {
  try {
    const response = await axios.get(`${API_URL}/user`);
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data || 'Failed to fetch users';
    }
    throw 'An unexpected error occurred';
  }
};
