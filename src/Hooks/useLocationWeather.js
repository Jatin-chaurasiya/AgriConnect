import { useReducer, useEffect, useCallback } from "react";
import { weatherReducer, initialState } from "../reducers/weatherReducer";
import statesDataList from "../data/statesData";
import { toast } from "react-toastify";
import { BASE_URL, API_ENDPOINTS } from "../Util/apiEndPoints";

export const useLocationWeather = () => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  useEffect(() => {
    dispatch({ type: "SET_STATES", payload: statesDataList });
  }, []);

  const handleStateChange = useCallback((stateName) => {
    const stateObj = statesDataList.find((s) => s.name === stateName);

    dispatch({
      type: "SET_STATE",
      payload: stateName,
      cities: stateObj?.cities || [],
    });

    return stateObj?.cities || [];
  }, []);

  const fetchWeather = useCallback(
    async (stateName, cityName, villageName = "") => {
      const selectedState = stateName || state.selectedState;
      const selectedCity = cityName || state.selectedCity;
      const selectedVillage = villageName || state.village;

      if (!selectedState || !selectedCity) {
        toast.error("Please select State and City");
        return;
      }

      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_WEATHER", payload: null });

      const params = new URLSearchParams({
        state: selectedState,
        city: selectedCity,
        ...(selectedVillage.trim() && { village: selectedVillage.trim() }),
      });

      try {
        const res = await fetch(
          `${BASE_URL}${API_ENDPOINTS.WEATHER}?${params.toString()}`,
        );

        if (!res.ok) throw new Error();

        const data = await res.json();

        dispatch({
          type: "SET_WEATHER",
          payload: data,
        });
      } catch (err) {
        toast.error("Failed to fetch weather.");
      } finally {
        dispatch({
          type: "SET_LOADING",
          payload: false,
        });
      }
    },
    [state.selectedState, state.selectedCity, state.village],
  );
  const fetchCurrentLocationWeather = async () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`,
          );

          const data = await res.json();

          const state = data.address.state;
          const city =
            data.address.city ||
            data.address.town ||
            data.address.county ||
            data.address.state_district;

          handleStateChange(state);

          dispatch({
            type: "SET_CITY",
            payload: city,
          });

          const params = new URLSearchParams({
            state,
            city,
          });

          const weatherRes = await fetch(
            `${BASE_URL}${API_ENDPOINTS.WEATHER}?${params.toString()}`,
          );

          if (!weatherRes.ok) return;

          const weather = await weatherRes.json();

          dispatch({
            type: "SET_CURRENT_WEATHER",
            payload: weather,
          });
        } catch (err) {
          console.log(err);
        }
      },
      (err) => console.log(err),
    );
  };
  useEffect(() => {
    fetchCurrentLocationWeather();
  }, []);
  return { state, dispatch, handleStateChange, fetchWeather };
};
