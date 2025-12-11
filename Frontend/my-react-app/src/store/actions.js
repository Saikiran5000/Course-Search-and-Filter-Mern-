// src/store/actions.js

export const setCourses = (courses) => ({
  type: "SET_COURSES",
  payload: courses,
});

export const setCategory = (category) => ({
  type: "SET_CATEGORY",
  payload: category,
});

export const setLevel = (level) => ({
  type: "SET_LEVEL",
  payload: level,
});
