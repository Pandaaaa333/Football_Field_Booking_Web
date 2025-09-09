import { useEffect, useState } from "react";
import { fetchFields } from "../services/fieldService";
import {
  FilterIcon,
  SearchIcon,
  AngleDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "./Icons";
import { renderStars } from "../utils/renderStars";
import FieldCard from "./FieldCard";

const FieldList = ({ onSelectPitch, onOpenFilterModal }) => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);

  // Gọi API khi component mount
  useEffect(() => {
    const loadFields = async () => {
      try {
        const data = await fetchFields();
        setFields(data);
      } catch (err) {
        console.error("Lỗi khi fetch sân:", err);
      } finally {
        setLoading(false);
      }
    };
    loadFields();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-500">Đang tải dữ liệu sân...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-emerald-700">Danh sách sân</h2>
        <div className="flex justify-center text-yellow-500 mt-2">
          {renderStars(5)}
        </div>
      </div>

      {/* Thanh filter + search */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 space-y-4 md:space-y-0 md:space-x-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenFilterModal}
            className="flex items-center px-4 py-2 bg-gray-200 rounded-lg text-sm"
          >
            <FilterIcon className="mr-2" /> Bộ lọc
          </button>
          <button className="flex items-center px-4 py-2 bg-gray-200 rounded-lg text-sm">
            Sắp xếp theo <AngleDownIcon className="ml-2" />
          </button>
        </div>
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-full md:w-auto max-w-sm">
          <input
            type="text"
            placeholder="Nhập tên sân..."
            className="flex-1 px-2 py-2 focus:outline-none"
          />
          <SearchIcon className="text-gray-400 ml-2" />
        </div>
      </div>

      {/* Danh sách sân */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {fields.length > 0 ? (
          fields.map((field) => (
            <FieldCard
              key={field.id}
              pitch={field}
              onViewDetails={() => onSelectPitch(field.id)} // ✅ truyền id đúng cách
            />
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">
            Không có sân nào.
          </p>
        )}
      </div>

      {/* Phân trang (chưa kết nối API phân trang) */}
      <div className="flex justify-center items-center space-x-2 mt-8">
        <button className="p-2 border rounded-full text-gray-500 hover:bg-gray-200">
          <ChevronLeftIcon />
        </button>
        <span className="px-4 py-2 bg-emerald-700 text-white rounded-lg">1</span>
        <button className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg">
          2
        </button>
        <button className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg">
          3
        </button>
        <span className="text-gray-500">...</span>
        <button className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg">
          32
        </button>
        <button className="p-2 border rounded-full text-gray-500 hover:bg-gray-200">
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
};

export default FieldList;



