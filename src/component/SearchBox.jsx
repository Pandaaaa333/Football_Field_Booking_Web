import { useState, useEffect } from "react";
import { getProvinces, getDistricts } from "../services/searchService";

export default function SearchBox({ onSearch }) {
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [fullAddress, setFullAddress] = useState("");

  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);

  // Lấy danh sách tỉnh khi load component
  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        setLoadingProvinces(true);
        const res = await getProvinces();
        setProvinces(res.data?.data || []);
      } catch (err) {
        console.error("Lỗi khi lấy danh sách tỉnh:", err);
      } finally {
        setLoadingProvinces(false);
      }
    };

    fetchProvinces();
  }, []);

  // Cập nhật fullAddress khi chọn tỉnh/huyện
  useEffect(() => {
    const provinceName =
      provinces.find((p) => p.code === selectedProvince)?.name || "";
    const districtName =
      districts.find((d) => d.code === selectedDistrict)?.name || "";

    if (provinceName && districtName) {
      setFullAddress(`${provinceName} - ${districtName}`);
    } else if (provinceName) {
      setFullAddress(provinceName);
    } else {
      setFullAddress("");
    }
  }, [selectedProvince, selectedDistrict, provinces, districts]);

  const handleProvinceChange = async (e) => {
    const provinceCode = e.target.value;
    setSelectedProvince(provinceCode);
    setSelectedDistrict("");
    setDistricts([]);

    if (provinceCode) {
      try {
        setLoadingDistricts(true);
        const res = await getDistricts(provinceCode);
        setDistricts(res.data?.data || []);
      } catch (err) {
        console.error("Lỗi khi lấy danh sách quận/huyện:", err);
      } finally {
        setLoadingDistricts(false);
      }
    }
  };

  const handleSearch = () => {
    if (!searchValue.trim() && !fullAddress) {
      alert("Vui lòng nhập tên sân hoặc chọn tỉnh/khu vực!");
      return;
    }

    // Trả kết quả lên parent component (HomeScreen)
    onSearch({
      name: searchValue.trim(),
      address: fullAddress,
    });
  };

  return (
    <div className="flex bg-white rounded-lg overflow-hidden max-w-2xl mx-auto">
      {/* Input tên sân */}
      <input
        type="text"
        placeholder="Nhập tên sân để tìm kiếm..."
        className="flex-1 p-2 outline-none text-black"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />

      {/* Chọn tỉnh */}
      <select
        className="p-2 text-black border-l"
        value={selectedProvince}
        onChange={handleProvinceChange}
      >
        <option value="">Chọn tỉnh thành</option>
        {loadingProvinces ? (
          <option disabled>Đang tải...</option>
        ) : (
          provinces.map((province) => (
            <option key={province.code} value={province.code}>
              {province.name}
            </option>
          ))
        )}
      </select>

      {/* Chọn huyện */}
      <select
        className="p-2 text-black border-l"
        value={selectedDistrict}
        onChange={(e) => setSelectedDistrict(e.target.value)}
        disabled={!selectedProvince}
      >
        <option value="">Chọn khu vực</option>
        {loadingDistricts ? (
          <option disabled>Đang tải...</option>
        ) : (
          districts.map((district) => (
            <option key={district.code} value={district.code}>
              {district.name}
            </option>
          ))
        )}
      </select>

      {/* Nút tìm kiếm */}
      <button
        className="bg-orange-500 px-4 py-2 text-white"
        onClick={handleSearch}
      >
        Tìm kiếm
      </button>
    </div>
  );
}
