import React, { useState, useEffect } from "react";
import { fetchProvinces, fetchDistricts } from "../services/locationService";

const FilterModal = ({ isVisible, onClose, onApplyFilter, initialFilters }) => {
  const [province, setProvince] = useState(initialFilters?.province || "");
  const [provinceCode, setProvinceCode] = useState(null);
  const [district, setDistrict] = useState(initialFilters?.district || "");
  const [date, setDate] = useState(initialFilters?.date || "");
  const [time, setTime] = useState(initialFilters?.time || "");
  const [minPrice, setMinPrice] = useState(initialFilters?.minPrice || 0);
  const [maxPrice, setMaxPrice] = useState(initialFilters?.maxPrice || 1000000);

  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);

  // Reset filter khi mở modal
  useEffect(() => {
    if (isVisible) {
      setProvince(initialFilters?.province || "");
      setProvinceCode(null);
      setDistrict(initialFilters?.district || "");
      setDate(initialFilters?.date || "");
      setTime(initialFilters?.time || "");
      setMinPrice(initialFilters?.minPrice || 0);
      setMaxPrice(initialFilters?.maxPrice || 1000000);
    }
  }, [isVisible, initialFilters]);

  // Load provinces khi modal mở
  useEffect(() => {
    const loadProvinces = async () => {
      if (!isVisible) return;
      const data = await fetchProvinces();
      setProvinces(data);
    };
    loadProvinces();
  }, [isVisible]);

  // Load districts khi provinceCode thay đổi
  useEffect(() => {
    const loadDistricts = async () => {
      if (!provinceCode) {
        setDistricts([]);
        setDistrict("");
        return;
      }
      const data = await fetchDistricts(provinceCode);
      setDistricts(data);
    };
    loadDistricts();
  }, [provinceCode]);

  const handleApply = () => {
    if (minPrice > maxPrice) {
      alert("Giá tối thiểu không được lớn hơn giá tối đa!");
      return;
    }
    onApplyFilter({ province, district, date, time, minPrice, maxPrice });
    onClose();
  };

  const handleClear = () => {
    setProvince("");
    setProvinceCode(null);
    setDistrict("");
    setDate("");
    setTime("");
    setMinPrice(0);
    setMaxPrice(1000000);
    onApplyFilter({ province: "", district: "", date: "", time: "", minPrice: 0, maxPrice: 1000000 });
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <h2 className="text-2xl font-bold text-center text-emerald-700 mb-6">Bộ lọc</h2>

        {/* Province */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Tỉnh, thành</label>
          <select
            value={province}
            onChange={(e) => {
              const selected = provinces.find((p) => p.name === e.target.value);
              setProvince(e.target.value);
              setProvinceCode(selected?.code || null);
            }}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Chọn tỉnh, thành</option>
            {provinces.map((p) => (
              <option key={p.code} value={p.name}>{p.name}</option>
            ))}
          </select>
        </div>

        {/* District */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Phường, xã</label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            disabled={!provinceCode || districts.length === 0}
          >
            <option value="">Chọn phường, xã</option>
            {districts.map((d) => (
              <option key={d.code} value={d.name}>{d.name}</option>
            ))}
          </select>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ngày</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Khung giờ</label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">Chọn khung giờ</option>
              <option value="18:00 - 19:00">18:00 - 19:00</option>
              <option value="19:00 - 20:00">19:00 - 20:00</option>
            </select>
          </div>
        </div>

        {/* Price */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Giá sân</label>
          <div className="flex items-center space-x-2 mb-2">
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              className="w-1/2 px-3 py-2 border rounded-md text-sm text-center"
              placeholder="Min"
            />
            <span className="text-gray-500">-</span>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-1/2 px-3 py-2 border rounded-md text-sm text-center"
              placeholder="Max"
            />
          </div>
          <input
            type="range"
            min="0"
            max="1000000"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg cursor-pointer"
          />
          <input
            type="range"
            min="0"
            max="1000000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg cursor-pointer mt-1"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>{minPrice.toLocaleString("vi-VN")} VND</span>
            <span>{maxPrice.toLocaleString("vi-VN")} VND</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={handleClear}
            className="w-1/2 py-2 rounded-lg border-2 border-emerald-700 text-emerald-700 font-bold hover:bg-emerald-50 transition-colors"
          >
            Hủy bỏ
          </button>
          <button
            onClick={handleApply}
            className="w-1/2 py-2 rounded-lg bg-emerald-700 text-white font-bold hover:bg-emerald-600 transition-colors"
          >
            Lọc
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;


