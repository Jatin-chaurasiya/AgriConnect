import { useReducer } from "react";
import diseasePredictionReducer from "../reducers/diseasePredictionReducer";

const initialState = {
  selectedImage: null,
  previewImage: null,
  loading: false,
  predictionResult: null,
};

export const useDiseasePrediction = () => {
  const [state, dispatch] = useReducer(
    diseasePredictionReducer,
    initialState
  );

  // ================= Image Upload =================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    dispatch({
      type: "SET_IMAGE",
      payload: {
        selectedImage: file,
        previewImage: URL.createObjectURL(file),
      },
    });
  };

  // ================= Predict (Dummy) =================

  const handlePredict = () => {
    if (!state.selectedImage) return;

    dispatch({
      type: "SET_LOADING",
      payload: true,
    });

    setTimeout(() => {
      dispatch({
        type: "SET_RESULT",
        payload: {
          diseaseName: "Tomato Early Blight",

          confidence: 97,

          symptoms: [
            "Brown circular spots",
            "Yellow leaves",
            "Dry patches",
            "Leaf drop",
          ],

          causes: [
            "Fungal infection",
            "High humidity",
            "Poor air circulation",
          ],

          treatment: [
            "Spray Mancozeb",
            "Remove infected leaves",
            "Avoid overhead irrigation",
          ],

          prevention: [
            "Use disease-free seeds",
            "Maintain crop rotation",
            "Keep field clean",
          ],
        },
      });

      dispatch({
        type: "SET_LOADING",
        payload: false,
      });
    }, 2000);
  };

  // ================= Reset =================

  const handleReset = () => {
    dispatch({
      type: "RESET",
    });
  };

  return {
    state,
    dispatch,
    handleImageChange,
    handlePredict,
    handleReset,
  };
};