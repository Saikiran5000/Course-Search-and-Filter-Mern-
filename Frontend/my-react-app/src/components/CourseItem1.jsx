// src/components/CourseItem.jsx
export default function CourseItem({ course }) {
  return (
    <div style={{ 
      border: "1px solid #ddd", 
      padding: 10, 
      marginBottom: 10, 
      borderRadius: 8 
    }}>
      <h3>{course.title}</h3>
      <p>Category: {course.category}</p>
      <p>Level: {course.level}</p>
    </div>
  );
}
