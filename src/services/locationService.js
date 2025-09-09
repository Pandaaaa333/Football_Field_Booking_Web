import axios from "axios";

export const fetchProvinces = async () => {
  try {
    const res = await axios.get("https://tinhthanhpho.com/api/v1/new-provinces");
    return res.data.data || [];
  } catch (err) {
    console.error("Lỗi fetch provinces:", err);
    throw err;
  }
};

export const fetchDistricts = async (provinceCode) => {
  try {
    const res = await axios.get(`https://tinhthanhpho.com/api/v1/new-provinces/${provinceCode}/wards`);
    return res.data.data || [];
  } catch (err) {
    console.error("Lỗi fetch districts:", err);
    throw err;
  }
};
