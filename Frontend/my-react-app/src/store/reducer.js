// src/store/reducer.js
const initialState = {
  courses: [],
  category: "",
  level: "",
};

export default function courseReducer(state = initialState, action) {
  switch (action.type) {
    case "SET_COURSES":
      return { ...state, courses: action.payload };

    case "SET_CATEGORY":
      return { ...state, category: action.payload };

    case "SET_LEVEL":
      return { ...state, level: action.payload };

    default:
      return state;
  }
}
