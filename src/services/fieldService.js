import api from "./api";

// Lấy danh sách tất cả các sân
export const fetchFields = async () => {
  try {
    const res = await api.get("/Complexes"); // backend /api/Complexes
    return res.data;
  } catch (err) {
    console.error("Lỗi khi fetch danh sách sân:", err);
    throw err;
  }
};

// Lấy chi tiết 1 sân theo id
export const fetchFieldById = async (id) => {
  try {
    const res = await api.get(`/Complexes/${id}`); // backend /api/Complexes/{id}
    return res.data;
  } catch (err) {
    console.error(`Lỗi khi fetch chi tiết sân ${id}:`, err);
    throw err;
  }
};