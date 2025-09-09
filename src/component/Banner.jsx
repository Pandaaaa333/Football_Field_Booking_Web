import background from "../assets/pic/background.png";
import SearchBox from "./SearchBox";
export default function Banner({ onSearch }) {
  return (
    <div
      className="w-screen h-[500px] relative flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* overlay mờ để chữ dễ đọc */}
      <div className="absolute inset-0 bg-opacity-40"></div>

      <div className="relative z-10 max-w-3xl px-4">
        <h1 className="text-4xl font-bold mb-2">
          ỨNG DỤNG HỖ TRỢ TÌM KIẾM SÂN BÓNG
        </h1>
        <p className="mb-6 text-lg">
          Dữ liệu được DATSAN36 cập nhật thường xuyên giúp cho người dùng tìm
          được sân một cách nhanh nhất
        </p>

        {/* SearchBox ở ngay dưới text */}
        <SearchBox onSearch={onSearch} />

        
      </div>
    </div>
  );
}
