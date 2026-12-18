export const initialState = {
  formData: {
    stateCode: null,
    state: "",
    districtCode: null,
    district: "",
    subdistrictCode: null,
    subdistrict: "",
    village: "",
    season: "",
    soilType: "",
    irrigation: "",
    previousCrop: "",
  },

  loading: false,
  recommendedCrop: null,

  selectedCrop: null,
  plannerInput: {
    landArea: "",
    budget: "",
  },
  lastPlannerRequest: null,

  plannerLoading: false,
  cropPlanner: null,
  plannerError: null,

  pdfLoading: false,
  pdfSuccess: false,
  pdfError: null,
};

export const cropReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
      };

    case "SET_LOCATION":
      return {
        ...state,
        formData: {
          ...state.formData,
          stateCode: action.payload.stateCode ?? null,
          state: action.payload.state ?? "",
          districtCode: action.payload.districtCode ?? null,
          district: action.payload.district ?? "",
          subdistrictCode: action.payload.subdistrictCode ?? null,
          subdistrict: action.payload.subdistrict ?? "",
          village: action.payload.village ?? "",
        },
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_RESULT":
      return {
        ...state,
        recommendedCrop: action.payload,
      };

    case "SELECT_CROP_FOR_PLANNER":
      return {
        ...state,
        selectedCrop: action.payload,
      };

    case "PLANNER_REQUEST":
      return {
        ...state,
        plannerLoading: true,
        cropPlanner: null,
        plannerError: null,
        selectedCrop: action.payload?.selectedCrop ?? state.selectedCrop,
        plannerInput: action.payload?.plannerInput ?? state.plannerInput,
        lastPlannerRequest:
          action.payload?.requestPayload ?? state.lastPlannerRequest,
      };

    case "PLANNER_SUCCESS":
      return {
        ...state,
        plannerLoading: false,
        cropPlanner: action.payload,
        plannerError: null,
      };

    case "PLANNER_FAILURE":
      return {
        ...state,
        plannerLoading: false,
        cropPlanner: null,
        plannerError: action.payload,
      };

    case "CLEAR_PLANNER":
      return {
        ...state,
        selectedCrop: null,
        plannerLoading: false,
        cropPlanner: null,
        plannerError: null,
        lastPlannerRequest: null,
        pdfLoading: false,
        pdfSuccess: false,
        pdfError: null,
      };

    case "PDF_REQUEST":
      return {
        ...state,
        pdfLoading: true,
        pdfSuccess: false,
        pdfError: null,
      };

    case "PDF_SUCCESS":
      return {
        ...state,
        pdfLoading: false,
        pdfSuccess: true,
        pdfError: null,
      };

    case "PDF_FAILURE":
      return {
        ...state,
        pdfLoading: false,
        pdfSuccess: false,
        pdfError: action.payload,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
};
