import GroupCard from "./GroupCard";

export default function GroupList({
  groups,
  courses,
  instructors,
  getGroupStats,
  onDelete,
}) {
  return (
    <div className="space-y-4">
      {groups.map((g) => {
        const stats = getGroupStats ? getGroupStats(g) : null;
        return (
          <GroupCard
            key={g.id}
            group={g}
            courseName={
              stats
                ? stats.courseName
                : courses?.find((c) => c.id === g.courseId)?.name ?? "—"
            }
            instructorName={
              stats
                ? stats.instructorName
                : instructors?.find((i) => i.id === g.instructorId)?.name ?? "—"
            }
            progress={stats ? stats.progress : g.progress ?? 0}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
}
