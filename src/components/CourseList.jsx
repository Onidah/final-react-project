import CourseCard from "./CourseCard";

export default function CourseList({ courses, onAddTopic }) {
  return (
    <div className="space-y-4">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} onAddTopic={onAddTopic} />
      ))}
    </div>
  );
}
