export const initialState = {
  dashboard: null,
  profile: null,
  loading: false,
  saving: false,
  error: null,
};

export const serviceProviderReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload, error: null };

    case "SET_SAVING":
      return { ...state, saving: action.payload, error: null };

    case "SET_DASHBOARD":
      return { ...state, dashboard: action.payload, loading: false, error: null };

    case "SET_PROFILE":
      return { ...state, profile: action.payload, loading: false, saving: false, error: null };

    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false, saving: false };

    default:
      return state;
  }
};
