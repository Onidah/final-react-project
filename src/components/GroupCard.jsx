import Button from "./Button";

export default function GroupCard({
  group,
  courseName,
  instructorName,
  progress,
  onDelete,
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-bold text-zinc-900">
          {group.name} · {courseName}
        </h3>
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          {progress}%
        </span>
      </div>

      <p className="mt-3 text-sm text-zinc-500">
        {instructorName} · {group.days.join("/")} {group.start}–{group.end} ·{" "}
        {group.room} · {group.students.length} studentë
      </p>

      <div className="mt-4">
        <Button variant="secondary" onClick={() => onDelete(group.id)}>
          Fshij grupin
        </Button>
      </div>
    </div>
  );
}
