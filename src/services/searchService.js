// src/services/searchService.js
import axios from "axios";

const BASE_URL = "https://tinhthanhpho.com/api/v1";

export const getProvinces = () => {
  return axios.get(`${BASE_URL}/new-provinces?limit=37`);
};

export const getDistricts = (provinceCode) => {
  return axios.get(`${BASE_URL}/new-provinces/${provinceCode}/wards?limit=100`);
};
