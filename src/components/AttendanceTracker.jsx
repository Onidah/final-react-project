import { useState } from "react";
import StudentRow from "./StudentRow";

export default function AttendanceTracker({
  groups = [],
  getGroupStats,
  onToggleAttendance,
}) {
  const [selectedGroupId, setSelectedGroupId] = useState(groups[0]?.id ?? "");
  const [date, setDate] = useState("2026-12-23");

  const selectedGroup = groups.find((g) => g.id === Number(selectedGroupId));
  const dateRecord = selectedGroup?.attendance?.[date] || {};

  const studentsWithStatus = selectedGroup
    ? selectedGroup.students.map((s) => ({
        ...s,
        present: Boolean(dateRecord[s.id]),
      }))
    : [];

  return (
    <div className="px-4 py-6 font-sans sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-3">
          <label
            htmlFor="group-select"
            className="text-[15px] font-medium text-zinc-900"
          >
            Grupi:
          </label>
          <div className="relative">
            <select
              id="group-select"
              value={selectedGroupId}
              onChange={(e) => setSelectedGroupId(Number(e.target.value))}
              className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-4 pr-10 text-[14px] font-medium text-zinc-800 shadow-sm hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-300"
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} – {getGroupStats ? getGroupStats(g).courseName : ""}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute inset-y-0 right-3 my-auto h-4 w-4 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-5 text-[20px] font-bold text-zinc-900">
            Prezenca – {selectedGroup?.name ?? "—"}
          </h2>

          <div className="mb-6 flex items-center gap-3">
            <label
              htmlFor="attendance-date"
              className="text-[15px] text-zinc-900"
            >
              Data:
            </label>
            <input
              id="attendance-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-[14px] font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-violet-200"
            />
          </div>

          <div className="mb-6">
            {studentsWithStatus.length === 0 ? (
              <p className="text-sm text-slate-500">
                Nuk ka studentë të regjistruar në këtë grup ende.
              </p>
            ) : (
              studentsWithStatus.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  onToggle={(studentId) =>
                    onToggleAttendance(selectedGroup.id, date, studentId)
                  }
                />
              ))
            )}
          </div>

          <hr className="mb-4 border-slate-100" />

          <p className="text-[13px] text-slate-500">
            Çdo student i shënuar regjistrohet si i pranishëm për këtë datë; të
            tjerët si mungues.
          </p>
        </div>
      </div>
    </div>
  );
}
