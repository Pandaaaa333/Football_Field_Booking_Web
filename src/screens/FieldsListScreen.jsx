import { useState, useEffect } from "react";
import FieldList from "../component/FieldList";
import FieldDetails from "../component/FieldDetails";
import FilterModal from "../component/FilterModal";
import api from "../services/api"; // axios instance
import Header from "../component/Header";
import Footer from "../component/Footer";

export default function FieldsListScreen() {
  const [fields, setFields] = useState([]); // danh sách sân từ backend
  const [filteredFields, setFilteredFields] = useState([]); // danh sách đã lọc
  const [selectedPitchId, setSelectedPitchId] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState({});

  // Fetch danh sách sân từ backend khi load trang
  useEffect(() => {
    api
      .get("/fields")
      .then((res) => {
        setFields(res.data);
        setFilteredFields(res.data); // hiển thị tất cả ban đầu
      })
      .catch((err) => {
        console.error("Lỗi khi fetch fields:", err);
      });
  }, []);

  const handleSelectPitch = (id) => setSelectedPitchId(id);
  const handleBackToList = () => setSelectedPitchId(null);

  // Hàm apply filter
  const handleApplyFilter = (newFilters) => {
    setFilters(newFilters);
    console.log("Applied Filters:", newFilters);

    const filtered = fields.filter((field) => {
      // Lọc theo province
      if (newFilters.province && field.province !== newFilters.province)
        return false;

      // Lọc theo district
      if (newFilters.district && field.district !== newFilters.district)
        return false;

      // Lọc theo giá
      if (
        field.price < (newFilters.minPrice || 0) ||
        field.price > (newFilters.maxPrice || 1000000)
      )
        return false;

      // Lọc theo date
      if (newFilters.date && field.availableDates) {
        // Giả sử field.availableDates là mảng các ngày có sẵn ["2025-09-08", "2025-09-09"]
        if (!field.availableDates.includes(newFilters.date)) return false;
      }

      // Lọc theo time
      if (newFilters.time && field.availableTimes) {
        // Giả sử field.availableTimes là mảng các khung giờ ["18:00 - 19:00"]
        if (!field.availableTimes.includes(newFilters.time)) return false;
      }

      return true;
    });

    setFilteredFields(filtered);
  };

  return (
    <div className="flex flex-col min-h-screen">
    <Header></Header>
      <main>
        {selectedPitchId ? (
          <FieldDetails pitchId={selectedPitchId} onBack={handleBackToList} />
        ) : (
          <FieldList
            fields={filteredFields} // dùng danh sách đã lọc
            onSelectPitch={handleSelectPitch}
            onOpenFilterModal={() => setIsFilterModalVisible(true)}
          />
        )}
      </main>

      <FilterModal
        isVisible={isFilterModalVisible}
        onClose={() => setIsFilterModalVisible(false)}
        onApplyFilter={handleApplyFilter}
        initialFilters={filters} // giữ filter cũ khi mở lại
      />
      <Footer></Footer>
    </div>
  );
}



