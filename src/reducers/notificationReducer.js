export const initialState = {
  notifications: [],
  unreadCount: 0,
  totalPages: 0,
  loading: false,
  error: null,
};

export const notificationReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload, error: null };

    case "SET_NOTIFICATIONS":
      return {
        ...state,
        notifications: action.payload?.content || [],
        totalPages: action.payload?.totalPages || 0,
        loading: false,
        error: null,
      };

    case "SET_UNREAD_COUNT":
      return { ...state, unreadCount: action.payload ?? 0 };

    case "MARK_READ":
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === action.payload ? { ...n, read: true } : n
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      };

    case "MARK_ALL_READ":
      return {
        ...state,
        notifications: state.notifications.map((n) => ({ ...n, read: true })),
        unreadCount: 0,
      };

    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
};
