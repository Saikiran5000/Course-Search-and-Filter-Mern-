import { useEffect, useState } from "react";
import axios from "axios";

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");

  useEffect(() => {
    fetchCourses();
  }, [category, level]); // Refetch when filters change

  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:5000/api/courses", {
      params: { category, level },
    });
    setCourses(res.data);
  };

  return (
    <div className="course-container">
      <h2>Available Courses</h2>

      {/* Filters */}
      <div className="filters">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
        </select>

        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      {/* Course Cards */}
      {courses.length === 0 ? (
        <p>No courses found</p>
      ) : (
        courses.map((course) => (
          <div key={course._id} className="course-card">
            <h3>{course.title}</h3>
            <p>Category: {course.category}</p>
            <p>Level: {course.level}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CourseList;
