import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/AuthService";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    setLoading(true);
    const res = await login(formData);

    console.log("Login success:", res);

    // Lưu token nếu backend trả về
    if (res.token) {
      localStorage.setItem("token", res.token);
    }

    // Lưu thêm thông tin user (ở đây là số điện thoại)
    const userData = {
      phone: formData.phone, // hoặc res.user.phone nếu backend trả về user
    };
    localStorage.setItem("user", JSON.stringify(userData));

    // Điều hướng về trang chủ
    navigate("/");
  } catch (err) {
    setError(err.message || "Đăng nhập thất bại");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold mb-6">Đăng nhập</h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="tel"
          name="phone"
          placeholder="Số điện thoại..."
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-3 border rounded focus:outline-blue-500"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Mật khẩu..."
          value={formData.password}
          onChange={handleChange}
          className="w-full p-3 border rounded focus:outline-blue-500"
          required
        />

        <button
          type="submit"
          className="w-full bg-gray-500 text-white py-3 rounded font-semibold hover:bg-gray-600"
          disabled={loading}
        >
          {loading ? "Đang xử lý..." : "ĐĂNG NHẬP"}
        </button>
      </form>

      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}

      <p className="mt-4 text-sm text-gray-600">
        Chưa có tài khoản?{" "}
        <Link to="/register" className="text-green-600 hover:underline">
          Đăng ký ngay
        </Link>
      </p>
    </div>
  );
}
