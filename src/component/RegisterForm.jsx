import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../services/AuthService";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",      // đổi từ fullName -> name
    email: "",
    phone: "",     // đổi từ phoneNumber -> phone
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);
      const res = await register(formData); // gửi đúng body { name, email, phone, password }
      setSuccess("Đăng ký thành công!");
      console.log("Register success:", res);
    } catch (err) {
      setError(err.message || "Đăng ký thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold mb-6">Đăng ký</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Họ và tên..."
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 border rounded focus:outline-blue-500"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email..."
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 border rounded focus:outline-blue-500"
          required
        />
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
          {loading ? "Đang xử lý..." : "ĐĂNG KÝ"}
        </button>
      </form>

      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
      {success && <p className="mt-2 text-green-600 text-sm">{success}</p>}

      <p className="mt-4 text-sm text-gray-600">
        Đã có tài khoản?{" "}
        <Link to="/login" className="text-green-600 hover:underline">
          Đăng nhập ngay
        </Link>
      </p>
    </div>
  );
}
