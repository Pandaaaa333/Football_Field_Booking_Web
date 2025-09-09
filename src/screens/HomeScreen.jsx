import Header from "../component/Header.jsx";
import Banner from "../component/Banner.jsx";
import Footer from "../component/Footer.jsx";

export default function HomeScreen() {
  const handleSearch = (data) => {
    console.log("Dữ liệu gửi backend:", data);
    // axios.post("/api/search", data);
  };

  return (
    <div className="bg-[#3e5c44] min-h-screen">
      <Header />
      <Banner onSearch={handleSearch} />
      <Footer />
    </div>
  );
}
