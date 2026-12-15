export const initialState = {
  dashboard: null,
  farmersPage: null,
  providersPage: null,
  servicesPage: null,
  bookingsPage: null,
  loading: false,
  error: null,
};

export const adminReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload, error: null };

    case "SET_DASHBOARD":
      return { ...state, dashboard: action.payload, loading: false, error: null };

    case "SET_FARMERS":
      return { ...state, farmersPage: action.payload, loading: false, error: null };

    case "SET_PROVIDERS":
      return { ...state, providersPage: action.payload, loading: false, error: null };

    case "SET_SERVICES":
      return { ...state, servicesPage: action.payload, loading: false, error: null };

    case "SET_BOOKINGS":
      return { ...state, bookingsPage: action.payload, loading: false, error: null };

    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
};
