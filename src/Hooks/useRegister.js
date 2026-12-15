import { useReducer, useCallback } from "react";
import { registerReducer, initialState } from "../reducers/registerReducer";
import uploadProfileImage from "../Util/uploadProfileImage";
import { registerByRole } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const useRegister = () => {
  const [state, dispatch] = useReducer(registerReducer, initialState);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profileImage") {
      const file = files?.[0];

      if (file) {
        dispatch({
          type: "SET_IMAGE",
          payload: {
            file,
            preview: URL.createObjectURL(file),
          },
        });
      }
    } else {
      dispatch({
        type: "UPDATE_FIELD",
        field: name,
        value,
      });
    }
  };

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });

      try {
        let imageUrl = null;

        if (state.profileImage) {
          imageUrl = await uploadProfileImage(state.profileImage);
        }

        const payload = {
          username: state.username,
          email: state.email,
          password: state.password,
          language: state.language,
          profileImageUrl: imageUrl,
        };

        if (state.role === "PROVIDER") {
          payload.businessName = state.businessName;
          payload.phone = state.phone;
          payload.address = state.address;
        }

        const data = await registerByRole(state.role, payload);
        toast.success(data?.message || "Registration successful!");

        dispatch({ type: "RESET" });

        if (state.role === "PROVIDER") {
          navigate("/login/provider");
        } else {
          navigate("/login/farmer");
        }
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Registration failed. Try again.";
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
    [state, navigate]
  );

  return {
    state,
    handleChange,
    handleSubmit,
  };
};
