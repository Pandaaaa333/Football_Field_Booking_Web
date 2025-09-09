import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Lấy user từ localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/"); // quay về trang chủ
  };

  return (
    <header className="flex justify-between items-center bg-green-900 p-4 text-white">
      {/* Logo + tên web */}
      <div className="flex items-center space-x-2">
        <img
          src="/src/assets/pic/logo.png"
          alt="logo"
          className="h-10 w-10 object-contain"
        />
        <span className="text-xl font-bold">DATSAN36</span>
      </div>

      {/* Menu */}
      <nav className="space-x-6">
        <Link to="/" className="hover:underline">Trang chủ</Link>
        <Link to="/fields-list" className="hover:underline">Danh sách sân</Link>
        <Link to="/about" className="hover:underline">Về chúng tôi</Link>
      </nav>

      {/* Nếu chưa login → hiện Đăng nhập */}
      {!user ? (
        <Link
          to="/login"
          className="bg-green-700 px-4 py-2 rounded hover:bg-green-600"
        >
          Đăng nhập
        </Link>
      ) : (
        // Nếu đã login → hiện avatar + sđt + logout
        <div className="flex items-center space-x-3">
          <img
            src="/src/assets/pic/default-picture.png"
            alt="avatar"
            className="h-10 w-10 rounded-full border"
          />
          <span>{user.phone}</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Đăng xuất
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
