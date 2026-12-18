import { useReducer, useCallback } from "react";
import { toast } from "react-toastify";
import {
  generateCropPlanner,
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
        type: "CLEAR_PLANNER",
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

  const executePlannerRequest = useCallback(
    async (requestPayload, selectedCrop, plannerInput) => {
      dispatch({
        type: "PLANNER_REQUEST",
        payload: {
          requestPayload,
          selectedCrop,
          plannerInput,
        },
      });

      try {
        const data = await generateCropPlanner(requestPayload);

        dispatch({
          type: "PLANNER_SUCCESS",
          payload: data,
        });

        toast.success("Personalized crop plan generated successfully.");
        return true;
      } catch (error) {
        const errorMessage =
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Failed to generate crop plan. Please try again.";

        console.error("Crop Planner Error:", error);

        dispatch({
          type: "PLANNER_FAILURE",
          payload: errorMessage,
        });

        toast.error(errorMessage);
        return false;
      }
    },
    [],
  );

  const handleGenerateCropPlanner = useCallback(
    async (selectedCrop, landArea, budget) => {
      if (state.plannerLoading) {
        return false;
      }

      if (!state.recommendedCrop) {
        toast.warning("Please generate crop recommendation first.");
        return false;
      }

      if (!selectedCrop) {
        toast.warning("Please select a crop to generate a plan.");
        return false;
      }

      const parsedLandArea = Number(landArea);
      const parsedBudget = Number(budget);

      const rawWeather =
        state.recommendedCrop?.weatherDetails ||
        state.recommendedCrop?.weather ||
        {};

      const weatherDetails = {
        ...rawWeather,
        ...(rawWeather.temperature === undefined &&
          state.recommendedCrop?.temperature !== undefined
          ? { temperature: state.recommendedCrop.temperature }
          : {}),
        ...(rawWeather.humidity === undefined &&
          state.recommendedCrop?.humidity !== undefined
          ? { humidity: state.recommendedCrop.humidity }
          : {}),
        ...(rawWeather.rainfall === undefined &&
          state.recommendedCrop?.rainfall !== undefined
          ? { rainfall: state.recommendedCrop.rainfall }
          : {}),
      };

      const requestPayload = {
        farmerDetails: {
          ...(state.formData.stateCode ? { stateCode: state.formData.stateCode } : {}),
          state: state.formData.state,
          ...(state.formData.districtCode ? { districtCode: state.formData.districtCode } : {}),
          district: state.formData.district,
          ...(state.formData.subdistrictCode ? { subdistrictCode: state.formData.subdistrictCode } : {}),
          ...(state.formData.subdistrict ? { subdistrict: state.formData.subdistrict } : {}),
          village: state.formData.village || "",
          season: state.formData.season,
          soilType: state.formData.soilType,
          irrigation: state.formData.irrigation,
          previousCrop: state.formData.previousCrop,
        },
        weatherDetails,
        selectedCrop,
        landArea: parsedLandArea,
        budget: parsedBudget,
        recommendedCrops: (state.recommendedCrop.recommendations || [])
          .map((item) => (typeof item === "string" ? item : item?.crop))
          .filter(Boolean),
      };

      console.log("Crop Planner Request Payload:", requestPayload);

      return executePlannerRequest(requestPayload, selectedCrop, {
        landArea: parsedLandArea,
        budget: parsedBudget,
      });
    },
    [state.plannerLoading, state.recommendedCrop, state.formData, executePlannerRequest],
  );

  const handleRetryCropPlanner = useCallback(async () => {
    if (state.plannerLoading || !state.lastPlannerRequest) {
      return false;
    }

    return executePlannerRequest(
      state.lastPlannerRequest,
      state.selectedCrop,
      state.plannerInput,
    );
  }, [
    state.plannerLoading,
    state.lastPlannerRequest,
    state.selectedCrop,
    state.plannerInput,
    executePlannerRequest,
  ]);

  const handleClearPlanner = useCallback(() => {
    dispatch({
      type: "CLEAR_PLANNER",
    });
  }, []);

  // ================= Download Crop Planner PDF =================

  const handleDownloadPlanner = useCallback(async () => {
    if (state.pdfLoading) {
      return;
    }

    if (!state.cropPlanner) {
      toast.warning("Please generate crop planner first.");
      return;
    }

    const cropName =
      state.cropPlanner.selectedCrop || state.cropPlanner.cropName;

    if (!cropName) {
      toast.error("Crop name is missing for PDF export.");
      return;
    }

    dispatch({
      type: "PDF_REQUEST",
    });

    try {
      const token = localStorage.getItem("token");

      const pdf = await downloadCropPlanner(cropName, token);

      const url = window.URL.createObjectURL(
        new Blob([pdf], { type: "application/pdf" }),
      );

      const link = document.createElement("a");

      link.href = url;

      link.download = `${cropName}-Crop-Planner.pdf`;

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
  }, [state.cropPlanner, state.pdfLoading]);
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

  const handleLocationChange = useCallback((loc) => {
    dispatch({
      type: "SET_LOCATION",
      payload: loc,
    });
  }, []);

  const handleReset = useCallback(() => {
    dispatch({
      type: "RESET",
    });
  }, []);

  return {
    state,
    dispatch,
    handleLocationChange,
    handleSubmit,
    handleGenerateCropPlanner,
    handleRetryCropPlanner,
    handleClearPlanner,
    handleDownloadPlanner,
    handleDownloadGuide,
    handleReset,
  };
};
