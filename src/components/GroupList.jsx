import GroupCard from "./GroupCard";

export default function GroupList({ groups, courses, instructors, onDelete }) {
  return (
    <div className="space-y-4">
      {groups.map((g) => (
        <GroupCard
          key={g.id}
          group={g}
          courseName={courses.find((c) => c.id === g.courseId)?.name ?? "—"}
          instructorName={instructors.find((i) => i.id === g.instructorId)?.name ?? "—"}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}