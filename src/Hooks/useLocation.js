import { useState, useEffect, useCallback, useRef } from "react";
import {
  getStates,
  getDistricts,
  getSubdistricts,
  getVillages,
  extractLocationErrorMessage,
} from "../api/locationApi";

const DEFAULT_VILLAGE_LIMIT = 1000;

export const useLocation = ({ onLocationChange } = {}) => {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [subdistricts, setSubdistricts] = useState([]);
  const [villages, setVillages] = useState([]);

  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");
  const [selectedSubdistrictCode, setSelectedSubdistrictCode] = useState("");
  const [selectedVillage, setSelectedVillage] = useState("");

  const [villagePagination, setVillagePagination] = useState({
    offset: 0,
    limit: DEFAULT_VILLAGE_LIMIT,
    total: 0,
    count: 0,
  });

  const [loading, setLoading] = useState({
    states: false,
    districts: false,
    subdistricts: false,
    villages: false,
  });

  const [errors, setErrors] = useState({
    states: null,
    districts: null,
    subdistricts: null,
    villages: null,
  });

  const districtAbortRef = useRef(null);
  const subdistrictAbortRef = useRef(null);
  const villageAbortRef = useRef(null);

  const emitChange = useCallback(
    (next) => {
      if (onLocationChange) {
        onLocationChange(next);
      }
    },
    [onLocationChange]
  );

  const loadStates = useCallback(async (forceRefresh = false) => {
    setLoading((prev) => ({ ...prev, states: true }));
    setErrors((prev) => ({ ...prev, states: null }));
    try {
      const data = await getStates({ forceRefresh });
      setStates(data);
    } catch (err) {
      const msg = extractLocationErrorMessage(err, "Failed to load states.");
      if (msg) setErrors((prev) => ({ ...prev, states: msg }));
    } finally {
      setLoading((prev) => ({ ...prev, states: false }));
    }
  }, []);

  useEffect(() => {
    loadStates(false);
    return () => {
      districtAbortRef.current?.abort();
      subdistrictAbortRef.current?.abort();
      villageAbortRef.current?.abort();
    };
  }, [loadStates]);

  const loadDistricts = useCallback(async (stateCode) => {
    districtAbortRef.current?.abort();
    const controller = new AbortController();
    districtAbortRef.current = controller;

    setLoading((prev) => ({ ...prev, districts: true }));
    setErrors((prev) => ({ ...prev, districts: null }));
    try {
      const data = await getDistricts(stateCode, controller.signal);
      setDistricts(data);
    } catch (err) {
      const msg = extractLocationErrorMessage(err, "Failed to load districts.");
      if (msg) setErrors((prev) => ({ ...prev, districts: msg }));
    } finally {
      if (districtAbortRef.current === controller) {
        setLoading((prev) => ({ ...prev, districts: false }));
      }
    }
  }, []);

  const loadSubdistricts = useCallback(async (districtCode) => {
    subdistrictAbortRef.current?.abort();
    const controller = new AbortController();
    subdistrictAbortRef.current = controller;

    setLoading((prev) => ({ ...prev, subdistricts: true }));
    setErrors((prev) => ({ ...prev, subdistricts: null }));
    try {
      const data = await getSubdistricts(districtCode, controller.signal);
      setSubdistricts(data);
    } catch (err) {
      const msg = extractLocationErrorMessage(
        err,
        "Failed to load subdistricts."
      );
      if (msg) setErrors((prev) => ({ ...prev, subdistricts: msg }));
    } finally {
      if (subdistrictAbortRef.current === controller) {
        setLoading((prev) => ({ ...prev, subdistricts: false }));
      }
    }
  }, []);

  const loadVillages = useCallback(
    async (stateCode, offset = 0, limit = DEFAULT_VILLAGE_LIMIT) => {
      if (!stateCode) return;
      villageAbortRef.current?.abort();
      const controller = new AbortController();
      villageAbortRef.current = controller;

      setLoading((prev) => ({ ...prev, villages: true }));
      setErrors((prev) => ({ ...prev, villages: null }));
      try {
        const res = await getVillages(stateCode, offset, limit, controller.signal);
        setVillages(res.villages || []);
        setVillagePagination({
          offset: res.offset ?? offset,
          limit: res.limit ?? limit,
          total: res.total ?? 0,
          count: res.count ?? 0,
        });
      } catch (err) {
        const msg = extractLocationErrorMessage(
          err,
          "External LGD Village API is currently unavailable."
        );
        if (msg) setErrors((prev) => ({ ...prev, villages: msg }));
      } finally {
        if (villageAbortRef.current === controller) {
          setLoading((prev) => ({ ...prev, villages: false }));
        }
      }
    },
    []
  );

  const selectState = useCallback(
    (rawCode) => {
      const stateCode = rawCode ? String(rawCode) : "";
      const stateObj = states.find(
        (s) => String(s.stateCode) === stateCode
      );

      districtAbortRef.current?.abort();
      subdistrictAbortRef.current?.abort();
      villageAbortRef.current?.abort();

      setSelectedStateCode(stateCode);
      setSelectedDistrictCode("");
      setSelectedSubdistrictCode("");
      setSelectedVillage("");
      setDistricts([]);
      setSubdistricts([]);
      setVillages([]);
      setVillagePagination({
        offset: 0,
        limit: DEFAULT_VILLAGE_LIMIT,
        total: 0,
        count: 0,
      });
      setErrors((prev) => ({
        ...prev,
        districts: null,
        subdistricts: null,
        villages: null,
      }));

      emitChange({
        stateCode: stateObj ? stateObj.stateCode : null,
        state: stateObj ? stateObj.stateNameEnglish : "",
        districtCode: null,
        district: "",
        subdistrictCode: null,
        subdistrict: "",
        village: "",
      });

      if (stateCode) {
        loadDistricts(stateCode);
        loadVillages(stateCode, 0, DEFAULT_VILLAGE_LIMIT);
      }
    },
    [states, emitChange, loadDistricts, loadVillages]
  );

  const selectDistrict = useCallback(
    (rawCode) => {
      const districtCode = rawCode ? String(rawCode) : "";
      const stateObj = states.find(
        (s) => String(s.stateCode) === selectedStateCode
      );
      const districtObj = districts.find(
        (d) => String(d.districtCode) === districtCode
      );

      subdistrictAbortRef.current?.abort();

      setSelectedDistrictCode(districtCode);
      setSelectedSubdistrictCode("");
      setSelectedVillage("");
      setSubdistricts([]);
      setErrors((prev) => ({ ...prev, subdistricts: null }));

      emitChange({
        stateCode: stateObj ? stateObj.stateCode : null,
        state: stateObj ? stateObj.stateNameEnglish : "",
        districtCode: districtObj ? districtObj.districtCode : null,
        district: districtObj ? districtObj.districtNameEnglish : "",
        subdistrictCode: null,
        subdistrict: "",
        village: "",
      });

      if (districtCode) {
        loadSubdistricts(districtCode);
      }
    },
    [states, districts, selectedStateCode, emitChange, loadSubdistricts]
  );

  const selectSubdistrict = useCallback(
    (rawCode) => {
      const subdistrictCode = rawCode ? String(rawCode) : "";
      const stateObj = states.find(
        (s) => String(s.stateCode) === selectedStateCode
      );
      const districtObj = districts.find(
        (d) => String(d.districtCode) === selectedDistrictCode
      );
      const subdistrictObj = subdistricts.find(
        (sd) => String(sd.subdistrictCode) === subdistrictCode
      );

      setSelectedSubdistrictCode(subdistrictCode);
      setSelectedVillage("");

      emitChange({
        stateCode: stateObj ? stateObj.stateCode : null,
        state: stateObj ? stateObj.stateNameEnglish : "",
        districtCode: districtObj ? districtObj.districtCode : null,
        district: districtObj ? districtObj.districtNameEnglish : "",
        subdistrictCode: subdistrictObj ? subdistrictObj.subdistrictCode : null,
        subdistrict: subdistrictObj ? subdistrictObj.subdistrictNameEnglish : "",
        village: "",
      });
    },
    [
      states,
      districts,
      subdistricts,
      selectedStateCode,
      selectedDistrictCode,
      emitChange,
    ]
  );

  const selectVillage = useCallback(
    (villageName) => {
      const stateObj = states.find(
        (s) => String(s.stateCode) === selectedStateCode
      );
      const districtObj = districts.find(
        (d) => String(d.districtCode) === selectedDistrictCode
      );
      const subdistrictObj = subdistricts.find(
        (sd) => String(sd.subdistrictCode) === selectedSubdistrictCode
      );

      setSelectedVillage(villageName);

      emitChange({
        stateCode: stateObj ? stateObj.stateCode : null,
        state: stateObj ? stateObj.stateNameEnglish : "",
        districtCode: districtObj ? districtObj.districtCode : null,
        district: districtObj ? districtObj.districtNameEnglish : "",
        subdistrictCode: subdistrictObj ? subdistrictObj.subdistrictCode : null,
        subdistrict: subdistrictObj ? subdistrictObj.subdistrictNameEnglish : "",
        village: villageName,
      });
    },
    [
      states,
      districts,
      subdistricts,
      selectedStateCode,
      selectedDistrictCode,
      selectedSubdistrictCode,
      emitChange,
    ]
  );

  const resetLocation = useCallback(() => {
    districtAbortRef.current?.abort();
    subdistrictAbortRef.current?.abort();
    villageAbortRef.current?.abort();

    setSelectedStateCode("");
    setSelectedDistrictCode("");
    setSelectedSubdistrictCode("");
    setSelectedVillage("");
    setDistricts([]);
    setSubdistricts([]);
    setVillages([]);
    setVillagePagination({
      offset: 0,
      limit: DEFAULT_VILLAGE_LIMIT,
      total: 0,
      count: 0,
    });
    setErrors((prev) => ({
      ...prev,
      districts: null,
      subdistricts: null,
      villages: null,
    }));

    emitChange({
      stateCode: null,
      state: "",
      districtCode: null,
      district: "",
      subdistrictCode: null,
      subdistrict: "",
      village: "",
    });
  }, [emitChange]);

  return {
    states,
    districts,
    subdistricts,
    villages,
    selectedStateCode,
    selectedDistrictCode,
    selectedSubdistrictCode,
    selectedVillage,
    villagePagination,
    loading,
    errors,
    selectState,
    selectDistrict,
    selectSubdistrict,
    selectVillage,
    loadStates,
    loadDistricts,
    loadSubdistricts,
    loadVillages,
    resetLocation,
  };
};
