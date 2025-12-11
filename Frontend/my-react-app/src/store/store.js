// src/store/store.js
import { createStore } from "redux";
import courseReducer from "./reducer";

const store = createStore(courseReducer);

export default store;
