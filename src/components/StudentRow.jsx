export default function StudentRow({ student, onToggle }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 py-3.5 last:border-0">
      <input
        type="checkbox"
        id={`student-${student.id}`}
        checked={student.present}
        onChange={() => onToggle(student.id)}
        className="h-5 w-5 cursor-pointer rounded border-slate-300 text-violet-600 focus:ring-violet-500"
      />
      <label
        htmlFor={`student-${student.id}`}
        className="cursor-pointer select-none text-[15px] font-medium text-zinc-900"
      >
        {student.name}
        <span className="ml-1.5 font-normal text-slate-400">
          · vijueshmëria –
        </span>
      </label>
    </div>
  );
}
