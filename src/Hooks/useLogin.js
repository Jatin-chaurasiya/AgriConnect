import { useReducer, useCallback, useContext, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { loginReducer, initialState } from "../reducers/loginReducer";
import { loginByRole } from "../api/authApi";
import { AppContext } from "../Context/AppContext";

const resolveRoleFromPath = (pathname) => {
  if (pathname === "/login/provider") return "PROVIDER";
  if (pathname === "/login/admin") return "ADMIN";
  return "FARMER";
};

export const useLogin = () => {
  const { setUser } = useContext(AppContext);
  const [state, dispatch] = useReducer(loginReducer, initialState);
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedRole, setSelectedRole] = useState(() =>
    resolveRoleFromPath(location.pathname)
  );

  useEffect(() => {
    if (
      location.pathname === "/login/farmer" ||
      location.pathname === "/login/provider" ||
      location.pathname === "/login/admin"
    ) {
      setSelectedRole(resolveRoleFromPath(location.pathname));
    }
  }, [location.pathname]);

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    dispatch({ type: "SET_ERROR", payload: null });
  };

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });

      try {
        const data = await loginByRole(selectedRole, {
          email: state.email,
          password: state.password,
        });

        const authenticatedRole = data.accountRole || selectedRole;

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", authenticatedRole);

        setUser({
          username: data.username,
          role: authenticatedRole,
          userId: data.userId ?? null,
          providerId: data.providerId ?? null,
          provider: Boolean(data.provider),
        });

        switch (authenticatedRole) {
          case "PROVIDER":
            navigate("/provider/dashboard", { replace: true });
            break;
          case "ADMIN":
            navigate("/admin/dashboard", { replace: true });
            break;
          case "FARMER":
          default:
            navigate("/", { replace: true });
            break;
        }
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Invalid email or password";
        dispatch({
          type: "SET_ERROR",
          payload: message,
        });
      } finally {
        dispatch({
          type: "SET_LOADING",
          payload: false,
        });
      }
    },
    [state.email, state.password, selectedRole, navigate, setUser]
  );

  return {
    state,
    selectedRole,
    handleRoleSelect,
    handleChange,
    handleSubmit,
  };
};
