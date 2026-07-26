import axios from "../Util/axiosConfig";
import { API_ENDPOINTS } from "../Util/apiEndPoints";

export const getCropPlanner = async (cropName, token) => {
  const response = await axios.post(
    API_ENDPOINTS.CROP_PLANNER,
    { cropName },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
export const downloadCropPlanner = async (cropName, token) => {

  const response = await axios.get(
    `${API_ENDPOINTS.CROP_PLANNER_EXPORT}?cropName=${cropName}`,
    {
      responseType: "blob",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;

};
export const downloadCultivationGuide = async (cropName, token) => {

  const response = await axios.get(
    `${API_ENDPOINTS.CULTIVATION_GUIDE_EXPORT}?cropName=${cropName}`,
    {
      responseType: "blob",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;

};