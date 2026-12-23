import { useState } from "react";
import StudentRow from "./StudentRow";

export default function AttendanceTracker() {
  const [selectedGroup, setSelectedGroup] = useState("Grupi A – React Frontend");
  const [date, setDate] = useState("2026-12-23");

  const [students, setStudents] = useState([
    { id: 1, name: "Drita Berisha", present: false },
    { id: 2, name: "Leart Gashi", present: false },
  ]);

  const handleToggleAttendance = (id) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, present: !s.present } : s))
    );
  };

  const groupShortName = selectedGroup.split("–")[0].trim();

  return (
    <div className="px-4 py-6 font-sans sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Selektimi i grupit */}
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
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-4 pr-10 text-[14px] font-medium text-zinc-800 shadow-sm hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-300"
            >
              <option>Grupi A – React Frontend</option>
              <option>Grupi B – React Frontend</option>
              <option>Grupi C – Fullstack</option>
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

        {/* Karta e prezencës */}
        <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-5 text-[20px] font-bold text-zinc-900">
            Prezenca – {groupShortName}
          </h2>

          <div className="mb-6 flex items-center gap-3">
            <label htmlFor="attendance-date" className="text-[15px] text-zinc-900">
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
            {students.map((student) => (
              <StudentRow
                key={student.id}
                student={student}
                onToggle={handleToggleAttendance}
              />
            ))}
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
