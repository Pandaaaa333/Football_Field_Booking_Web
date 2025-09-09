import { useState, useEffect } from "react";
import { MapMarkerAltIcon, ChevronLeftIcon } from "./Icons";
import { renderStars } from "../utils/renderStars";
import FieldCard from "./FieldCard";
import { fetchFieldById, fetchFields } from "../services/fieldService";

const FieldDetails = ({ pitchId, onBack }) => {
  const [pitch, setPitch] = useState(null);
  const [relatedFields, setRelatedFields] = useState([]);
  const [loading, setLoading] = useState(true);

  // State cho đặt sân
  const [selectedDate, setSelectedDate] = useState("2024-12-01");
  const [selectedTime, setSelectedTime] = useState("19:00 - 20:00");
  const [selectedField, setSelectedField] = useState("Sân 1");

  // Hàm load chi tiết sân
  const loadFieldById = async (id) => {
    try {
      setLoading(true);
      setPitch(null); // reset pitch cũ
      const field = await fetchFieldById(id);
      setPitch(field);

      const allFields = await fetchFields();
      setRelatedFields(allFields.filter((f) => f.id !== id).slice(0, 3));

      // reset booking form
      setSelectedDate("2024-12-01");
      setSelectedTime("19:00 - 20:00");
      setSelectedField("Sân 1");
    } catch (err) {
      console.error("Lỗi khi load chi tiết sân:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load sân ban đầu
  useEffect(() => {
    loadFieldById(pitchId);
  }, [pitchId]);

  const handleBooking = () => {
    console.log("Booking successful!", {
      pitchId: pitch.id,
      selectedDate,
      selectedTime,
      selectedField,
    });
    onBack?.();
  };

  if (loading) return <p className="text-center text-gray-500">Đang tải chi tiết sân...</p>;
  if (!pitch) return <p className="text-center text-red-500">Không tìm thấy sân!</p>;

  const TimeSlot = ({ time, isSelected, onClick }) => (
    <button
      onClick={onClick}
      className={`px-3 py-1 m-1 rounded-md text-sm border-2 ${
        isSelected
          ? "border-emerald-700 bg-emerald-700 text-white"
          : "border-gray-300 text-gray-700"
      }`}
    >
      {time}
    </button>
  );

  const FieldOption = ({ field, isSelected, onClick }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 m-1 rounded-md border-2 ${
        isSelected
          ? "border-emerald-700 bg-emerald-700 text-white"
          : "border-gray-300 text-gray-700"
      }`}
    >
      {field}
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-emerald-700 mb-4"
      >
        <ChevronLeftIcon className="mr-2" /> Quay lại
      </button>

      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Thông tin sân */}
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-emerald-700">{pitch.name}</h1>
          <div className="flex items-center text-yellow-500 mt-2">
            {renderStars(pitch.rating || 5)}
            <span className="ml-2 text-gray-600 text-sm">({pitch.reviews || 0} đánh giá)</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row mt-6 gap-8">
          {/* Left Side */}
          <div className="lg:w-2/3">
            <div className="flex items-center text-gray-600 mb-4">
              <MapMarkerAltIcon className="mr-2" />
              <span>{pitch.address || "Chưa có địa chỉ"}</span>
            </div>
            <p className="text-gray-700 mb-4">{pitch.description || "Chưa có mô tả"}</p>

            <img
              src={pitch.image || "/default-pitch.jpg"}
              alt={pitch.name}
              className="w-full rounded-lg shadow-md mb-6"
            />

            {/* Các sân khác */}
            <div className="mt-8 border-t border-gray-200 pt-6">
              <h3 className="text-xl font-bold text-center text-emerald-700 mb-6">
                Các sân bóng khác
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedFields.map((f) => (
                  <FieldCard
                    key={f.id}
                    pitch={f}
                    onViewDetails={() => loadFieldById(f.id)} // load sân mới mà không navigate
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Booking Form */}
          <div className="lg:w-1/3">
            <div className="bg-green-100 p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Bảng đặt sân</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleBooking();
                }}
              >
                <div className="mb-4">
                  <label htmlFor="date" className="block text-gray-700 font-bold mb-2">
                    Chọn ngày
                  </label>
                  <input
                    type="date"
                    id="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-bold mb-2">Khung giờ</label>
                  <div className="flex flex-wrap">
                    {["18:00 - 19:00", "19:00 - 20:00", "20:00 - 21:00"].map((time) => (
                      <TimeSlot
                        key={time}
                        time={time}
                        isSelected={selectedTime === time}
                        onClick={() => setSelectedTime(time)}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-bold mb-2">Chọn sân</label>
                  <div className="flex flex-wrap">
                    {["Sân 1", "Sân 2", "Sân 3"].map((field) => (
                      <FieldOption
                        key={field}
                        field={field}
                        isSelected={selectedField === field}
                        onClick={() => setSelectedField(field)}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-700 text-white font-bold py-3 rounded-lg hover:bg-emerald-600 transition-colors duration-200"
                >
                  ĐẶT SÂN
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FieldDetails;
