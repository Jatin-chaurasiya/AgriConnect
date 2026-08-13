import { useReducer, useCallback } from "react";
import { toast } from "react-toastify";
import {
  getCropPlanner,
  downloadCropPlanner,
  downloadCultivationGuide,
} from "./cropPlannerApi";
import { cropReducer, initialState } from "../reducers/cropReducer";
import { BASE_URL, API_ENDPOINTS } from "../Util/apiEndPoints";

export const useCropRecommendation = () => {
  const [state, dispatch] = useReducer(cropReducer, initialState);

  // ================= Crop Recommendation =================

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      dispatch({
        type: "SET_LOADING",
        payload: true,
      });

      dispatch({
        type: "SET_RESULT",
        payload: null,
      });

      dispatch({
        type: "PLANNER_SUCCESS",
        payload: null,
      });

      try {
        const response = await fetch(
          `${BASE_URL}${API_ENDPOINTS.CROP_RECOMMENDATION}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              state: state.formData.state,
              district: state.formData.district,
              village: state.formData.village,
              season: state.formData.season,
              soil_type: state.formData.soilType,
              irrigation: state.formData.irrigation,
              previous_crop: state.formData.previousCrop,
            }),
          },
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);

          throw new Error(
            errorData?.message || `Server Error: ${response.status}`,
          );
        }

        const data = await response.json();

        console.log("FULL RESPONSE:", data);
        console.log("RECOMMENDATIONS:", data.recommendations);
        console.log("IS ARRAY:", Array.isArray(data.recommendations));

        console.log("Crop Recommendation Response:", data);

        dispatch({
          type: "SET_RESULT",
          payload: data,
        });

        toast.success("Crop recommendation generated successfully.");
      } catch (error) {
        console.error("Crop Recommendation Error:", error);

        toast.error(error.message || "Failed to get crop recommendation.");
      } finally {
        dispatch({
          type: "SET_LOADING",
          payload: false,
        });
      }
    },
    [state.formData],
  );
  // ================= Crop Planner =================

  const handleCropPlanner = useCallback(async () => {
    if (!state.recommendedCrop) {
      toast.warning("Please generate crop recommendation first.");
      return;
    }

    // Planner ko baad mein selected crop ke basis par update karenge.
    console.log("Recommended crops:", state.recommendedCrop.recommendations);
  }, [state.recommendedCrop]);

  // ================= Download Crop Planner PDF =================

  const handleDownloadPlanner = useCallback(async () => {
    if (!state.cropPlanner) {
      toast.warning("Please generate crop planner first.");
      return;
    }

    dispatch({
      type: "PDF_REQUEST",
    });

    try {
      const token = localStorage.getItem("token");

      const pdf = await downloadCropPlanner(state.cropPlanner.cropName, token);

      const url = window.URL.createObjectURL(
        new Blob([pdf], { type: "application/pdf" }),
      );

      const link = document.createElement("a");

      link.href = url;

      link.download = `${state.cropPlanner.cropName}-Crop-Planner.pdf`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);

      dispatch({
        type: "PDF_SUCCESS",
      });

      toast.success("Planner downloaded successfully.");
    } catch (error) {
      console.error(error);

      dispatch({
        type: "PDF_FAILURE",
        payload: error.response?.data?.message || error.message,
      });

      toast.error(
        error.response?.data?.message || "Failed to download planner.",
      );
    }
  }, [state.cropPlanner]);
  const handleDownloadGuide = useCallback(async () => {
    if (!state.cropPlanner) {
      toast.warning("Please generate cultivation guide first.");
      return;
    }

    dispatch({
      type: "PDF_REQUEST",
    });

    try {
      const token = localStorage.getItem("token");

      const pdf = await downloadCultivationGuide(
        state.cropPlanner.cropName,
        token,
      );

      const url = window.URL.createObjectURL(
        new Blob([pdf], {
          type: "application/pdf",
        }),
      );

      const link = document.createElement("a");

      link.href = url;

      link.download = `${state.cropPlanner.cropName}-Cultivation-Guide.pdf`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);

      dispatch({
        type: "PDF_SUCCESS",
      });

      toast.success("Cultivation Guide downloaded.");
    } catch (error) {
      dispatch({
        type: "PDF_FAILURE",
        payload: error.message,
      });

      toast.error("Failed to download guide.");
    }
  }, [state.cropPlanner]);

  // ================= Reset =================

  const handleReset = useCallback(() => {
    dispatch({
      type: "RESET",
    });
  }, []);

  return {
    state,
    dispatch,
    handleSubmit,
    handleCropPlanner,
    handleDownloadPlanner,
    handleDownloadGuide,
    handleReset,
  };
};
