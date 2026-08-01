const diseasePredictionReducer = (state, action) => {
  switch (action.type) {

    // ================= Set Image =================

    case "SET_IMAGE":
      return {
        ...state,
        selectedImage: action.payload.selectedImage,
        previewImage: action.payload.previewImage,
        predictionResult: null,
      };

    // ================= Loading =================

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    // ================= Prediction Result =================

    case "SET_RESULT":
      return {
        ...state,
        predictionResult: action.payload,
      };

    // ================= Reset =================

    case "RESET":
      return {
        selectedImage: null,
        previewImage: null,
        loading: false,
        predictionResult: null,
      };

    default:
      return state;
  }
};

export default diseasePredictionReducer;