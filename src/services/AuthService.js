import axios from "axios";

const API_URL = "http://localhost:5000/api/Auth"; // đổi sang base URL backend của bạn

export const register = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Đã xảy ra lỗi" };
  }
};

export const login = async (userData) => {
  const res = await axios.post(`${API_URL}/login`, userData);
  return res.data; // giả sử trả về { token: "..." }
};
