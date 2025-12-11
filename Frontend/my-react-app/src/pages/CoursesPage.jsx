// src/pages/CoursesPage.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import CourseItem from "../components/CourseItem1";
import { setCourses, setCategory, setLevel } from "../store/actions";

export default function CoursesPage() {
  const dispatch = useDispatch();
  const { courses, category, level } = useSelector((s) => s);

  // Fetch when filters change
  useEffect(() => {
    const fetchCourses = async () => {
      const params = new URLSearchParams();
      if (category) params.append("category", category);
      if (level) params.append("level", level);

      const res = await axios.get(`http://localhost:5000/courses?${params}`);
      dispatch(setCourses(res.data));
    };

    fetchCourses();
  }, [category, level]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Courses</h2>

      {/* Filters */}
      <label>
        Category:{" "}
        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          <option value="">All</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
        </select>
      </label>

      <label style={{ marginLeft: 15 }}>
        Level:{" "}
        <select
          value={level}
          onChange={(e) => dispatch(setLevel(e.target.value))}
        >
          <option value="">All</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </label>

      <div style={{ marginTop: 20 }}>
        {courses.map((c) => (
          <CourseItem key={c.id} course={c} />
        ))}
      </div>
    </div>
  );
}
