import { useReducer, useEffect, useCallback, useState } from "react";
import { weatherReducer, initialState } from "../reducers/weatherReducer";
import { toast } from "react-toastify";
import axiosInstance from "../Util/axiosConfig";
import { API_ENDPOINTS } from "../Util/apiEndPoints";

export const useLocationWeather = () => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);
  const [manualLocation, setManualLocation] = useState({
    stateCode: null,
    state: "",
    districtCode: null,
    district: "",
    subdistrictCode: null,
    subdistrict: "",
    village: "",
  });

  const handleManualLocationChange = useCallback((loc) => {
    setManualLocation(loc);
    dispatch({
      type: "SET_STATE",
      payload: loc.state || "",
      cities: [],
    });
    dispatch({
      type: "SET_CITY",
      payload: loc.district || "",
    });
    dispatch({
      type: "SET_VILLAGE",
      payload: loc.village || "",
    });
  }, []);

  const fetchWeather = useCallback(async () => {
    if (!manualLocation.stateCode && !manualLocation.state) {
      toast.error("Please select State and District");
      return;
    }
    if (!manualLocation.districtCode && !manualLocation.district) {
      toast.error("Please select District");
      return;
    }

    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_WEATHER", payload: null });

    const params = {};
    if (manualLocation.stateCode) params.stateCode = manualLocation.stateCode;
    if (manualLocation.districtCode) params.districtCode = manualLocation.districtCode;
    if (manualLocation.subdistrictCode) params.subdistrictCode = manualLocation.subdistrictCode;
    if (manualLocation.state) params.state = manualLocation.state;
    if (manualLocation.district) params.city = manualLocation.district;
    if (manualLocation.village?.trim()) params.village = manualLocation.village.trim();

    try {
      const response = await axiosInstance.get(API_ENDPOINTS.WEATHER, { params });
      dispatch({
        type: "SET_WEATHER",
        payload: response.data,
      });
    } catch (err) {
      const msg =
        err.response?.data?.message || "Failed to fetch weather.";
      toast.error(msg);
    } finally {
      dispatch({
        type: "SET_LOADING",
        payload: false,
      });
    }
  }, [manualLocation]);

  // Preserve independent current-location weather without overwriting manual farm/weather selection
  const fetchCurrentLocationWeather = async () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`
          );

          const data = await res.json();
          const detectedState = data?.address?.state;
          const detectedCity =
            data?.address?.city ||
            data?.address?.town ||
            data?.address?.county ||
            data?.address?.state_district;

          if (!detectedState || !detectedCity) return;

          const weatherRes = await axiosInstance.get(API_ENDPOINTS.WEATHER, {
            params: {
              state: detectedState,
              city: detectedCity,
            },
          });

          dispatch({
            type: "SET_CURRENT_WEATHER",
            payload: weatherRes.data,
          });
        } catch (err) {
          console.log(err);
        }
      },
      (err) => console.log(err)
    );
  };

  useEffect(() => {
    fetchCurrentLocationWeather();
  }, []);

  return {
    state,
    dispatch,
    manualLocation,
    handleManualLocationChange,
    fetchWeather,
  };
};
