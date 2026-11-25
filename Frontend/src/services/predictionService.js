
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const predictHousePrice = async (houseData) => {
  const response = await api.post("/predict", houseData);

  return response.data;
};
