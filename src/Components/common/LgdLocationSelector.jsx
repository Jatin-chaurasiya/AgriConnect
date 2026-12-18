import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "../../Hooks/useLocation";

const MAX_RENDERED_VILLAGES = 100;

const LgdLocationSelector = ({
  onLocationChange,
  resetSignal = 0,
  colClass = "col-md-6 col-lg-3",
  requireState = true,
  requireDistrict = true,
  requireSubdistrict = false,
  showLabels = true,
}) => {
  const {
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
  } = useLocation({ onLocationChange });

  const [villageSearch, setVillageSearch] = useState("");

  useEffect(() => {
    if (resetSignal > 0) {
      resetLocation();
      setVillageSearch("");
    }
  }, [resetSignal, resetLocation]);

  useEffect(() => {
    setVillageSearch("");
  }, [selectedStateCode, selectedDistrictCode, selectedSubdistrictCode]);

  // Filter villages if external API actually returned districtCode/subdistrictCode;
  // otherwise retain state-level villages without fabricating identifiers.
  const { scopedVillages, isSubdistrictFiltered, isDistrictFiltered } =
    useMemo(() => {
      if (!Array.isArray(villages) || villages.length === 0) {
        return {
          scopedVillages: [],
          isSubdistrictFiltered: false,
          isDistrictFiltered: false,
        };
      }

      if (selectedSubdistrictCode) {
        const subMatches = villages.filter(
          (v) =>
            v.subdistrictCode &&
            String(v.subdistrictCode) === String(selectedSubdistrictCode)
        );
        if (subMatches.length > 0) {
          return {
            scopedVillages: subMatches,
            isSubdistrictFiltered: true,
            isDistrictFiltered: true,
          };
        }
      }

      if (selectedDistrictCode) {
        const distMatches = villages.filter(
          (v) =>
            v.districtCode &&
            String(v.districtCode) === String(selectedDistrictCode)
        );
        if (distMatches.length > 0) {
          return {
            scopedVillages: distMatches,
            isSubdistrictFiltered: false,
            isDistrictFiltered: true,
          };
        }
      }

      return {
        scopedVillages: villages,
        isSubdistrictFiltered: false,
        isDistrictFiltered: false,
      };
    }, [villages, selectedDistrictCode, selectedSubdistrictCode]);

  const filteredVillages = useMemo(() => {
    const query = villageSearch.trim().toLowerCase();
    const list = query
      ? scopedVillages.filter((v) =>
          (v.villageNameEnglish || "").toLowerCase().includes(query)
        )
      : scopedVillages;
    return list.slice(0, MAX_RENDERED_VILLAGES);
  }, [scopedVillages, villageSearch]);

  const { offset, limit, total } = villagePagination;
  const hasPrevPage = offset > 0;
  const hasNextPage = total > offset + limit;

  return (
    <div className="row g-3">
      {/* STATE */}
      <div className={colClass}>
        {showLabels && (
          <label className="form-label fw-semibold">
            State {requireState && <span className="text-danger">*</span>}
          </label>
        )}
        <select
          className="form-select"
          value={selectedStateCode}
          onChange={(e) => selectState(e.target.value)}
          disabled={loading.states}
          required={requireState}
        >
          <option value="">
            {loading.states
              ? "Loading states..."
              : states.length === 0
              ? "No states available"
              : "Select State"}
          </option>
          {states.map((s) => (
            <option key={s.stateCode} value={s.stateCode}>
              {s.stateNameEnglish}
            </option>
          ))}
        </select>
        {errors.states && (
          <div className="d-flex align-items-center justify-content-between text-danger small mt-1">
            <span>{errors.states}</span>
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-decoration-none"
              onClick={() => loadStates(true)}
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* DISTRICT */}
      <div className={colClass}>
        {showLabels && (
          <label className="form-label fw-semibold">
            District {requireDistrict && <span className="text-danger">*</span>}
          </label>
        )}
        <select
          className="form-select"
          value={selectedDistrictCode}
          onChange={(e) => selectDistrict(e.target.value)}
          disabled={!selectedStateCode || loading.districts}
          required={requireDistrict}
        >
          <option value="">
            {!selectedStateCode
              ? "Select state first"
              : loading.districts
              ? "Loading districts..."
              : districts.length === 0
              ? "No districts available."
              : "Select District"}
          </option>
          {districts.map((d) => (
            <option key={d.districtCode} value={d.districtCode}>
              {d.districtNameEnglish}
            </option>
          ))}
        </select>
        {errors.districts && (
          <div className="d-flex align-items-center justify-content-between text-danger small mt-1">
            <span>{errors.districts}</span>
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-decoration-none"
              onClick={() => loadDistricts(selectedStateCode)}
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* SUBDISTRICT */}
      <div className={colClass}>
        {showLabels && (
          <label className="form-label fw-semibold">
            Subdistrict{" "}
            {requireSubdistrict && <span className="text-danger">*</span>}
          </label>
        )}
        <select
          className="form-select"
          value={selectedSubdistrictCode}
          onChange={(e) => selectSubdistrict(e.target.value)}
          disabled={!selectedDistrictCode || loading.subdistricts}
          required={requireSubdistrict}
        >
          <option value="">
            {!selectedDistrictCode
              ? "Select district first"
              : loading.subdistricts
              ? "Loading subdistricts..."
              : subdistricts.length === 0
              ? "No subdistricts available."
              : "Select Subdistrict (Optional)"}
          </option>
          {subdistricts.map((sd) => (
            <option key={sd.subdistrictCode} value={sd.subdistrictCode}>
              {sd.subdistrictNameEnglish}
            </option>
          ))}
        </select>
        {errors.subdistricts && (
          <div className="d-flex align-items-center justify-content-between text-danger small mt-1">
            <span>{errors.subdistricts}</span>
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-decoration-none"
              onClick={() => loadSubdistricts(selectedDistrictCode)}
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* VILLAGE */}
      <div className={colClass}>
        {showLabels && (
          <label className="form-label fw-semibold">Village (Optional)</label>
        )}
        <input
          type="text"
          className="form-control form-control-sm mb-1"
          placeholder={
            selectedStateCode
              ? "Search loaded villages..."
              : "Select state first"
          }
          value={villageSearch}
          onChange={(e) => setVillageSearch(e.target.value)}
          disabled={!selectedStateCode || loading.villages}
        />
        <select
          className="form-select"
          value={selectedVillage}
          onChange={(e) => selectVillage(e.target.value)}
          disabled={!selectedStateCode || loading.villages}
        >
          <option value="">
            {!selectedStateCode
              ? "Select state first"
              : loading.villages
              ? "Loading villages..."
              : filteredVillages.length === 0
              ? "No villages available."
              : "Select Village (Optional)"}
          </option>
          {filteredVillages.map((v, idx) => {
            const name = v.villageNameEnglish || "";
            if (!name) return null;
            return (
              <option key={v.villageCode || `${name}-${idx}`} value={name}>
                {name}
                {!isDistrictFiltered && v.districtNameEnglish
                  ? ` (${v.districtNameEnglish})`
                  : ""}
              </option>
            );
          })}
        </select>

        {selectedStateCode && !loading.villages && !errors.villages && (
          <div className="d-flex align-items-center justify-content-between mt-1">
            <small className="text-muted" style={{ fontSize: "0.72rem" }}>
              {isSubdistrictFiltered
                ? "Filtered by subdistrict"
                : isDistrictFiltered
                ? "Filtered by district"
                : total > 0
                ? `State villages (${offset + 1}-${Math.min(
                    offset + villages.length,
                    total
                  )} of ${total})`
                : ""}
            </small>
            {(hasPrevPage || hasNextPage) && (
              <div className="btn-group btn-group-sm">
                <button
                  type="button"
                  className="btn btn-outline-secondary py-0 px-1"
                  disabled={!hasPrevPage}
                  onClick={() =>
                    loadVillages(
                      selectedStateCode,
                      Math.max(0, offset - limit),
                      limit
                    )
                  }
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary py-0 px-1"
                  disabled={!hasNextPage}
                  onClick={() =>
                    loadVillages(selectedStateCode, offset + limit, limit)
                  }
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {errors.villages && (
          <div className="d-flex align-items-center justify-content-between text-danger small mt-1">
            <span>{errors.villages}</span>
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-decoration-none"
              onClick={() => loadVillages(selectedStateCode, offset, limit)}
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LgdLocationSelector;
