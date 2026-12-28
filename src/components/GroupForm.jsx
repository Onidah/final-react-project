import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import Select from "./Select";

const DAYS = ["Hën", "Mar", "Mër", "Enj", "Pre"];

export default function GroupForm({ courses, instructors, onAddGroup }) {
  const [name, setName] = useState("");
  const [courseId, setCourseId] = useState(courses[0]?.id ?? "");
  const [instructorId, setInstructorId] = useState(instructors[0]?.id ?? "");
  const [days, setDays] = useState([]);
  const [start, setStart] = useState("18:00");
  const [end, setEnd] = useState("20:00");
  const [room, setRoom] = useState("Salla 1");
  const [error, setError] = useState("");

  function toggleDay(day) {
    setDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) return setError("Shkruaj emrin e grupit.");
    if (days.length === 0) return setError("Zgjidh të paktën një ditë.");
    if (start >= end) {
      return setError("Ora e fillimit duhet të jetë para orës së mbarimit.");
    }

    const result = onAddGroup({
      name: name.trim(),
      courseId: Number(courseId),
      instructorId: Number(instructorId),
      days,
      start,
      end,
      room: room.trim(),
    });

    if (result) return setError(result);

    setError("");
    setName("");
    setDays([]);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
    >
      <h2 className="mb-4 text-xl font-bold text-zinc-900">Grup i ri</h2>

      <div className="flex flex-wrap items-center gap-3">
        <Input
          id="group-name"
          placeholder="Emri (p.sh. Grupi 3 – mbrëmje)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-64"
        />
        <Select
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          options={courses.map((c) => ({ value: c.id, label: c.name }))}
        />
        <Select
          value={instructorId}
          onChange={(e) => setInstructorId(e.target.value)}
          options={instructors.map((i) => ({ value: i.id, label: i.name }))}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {DAYS.map((day) => (
          <label
            key={day}
            className="flex cursor-pointer items-center gap-2 text-[15px] text-zinc-800"
          >
            <input
              type="checkbox"
              checked={days.includes(day)}
              onChange={() => toggleDay(day)}
              className="h-4 w-4 accent-violet-600"
            />
            {day}
          </label>
        ))}

        <Input
          type="time"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="w-36"
        />
        <Input
          type="time"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          className="w-36"
        />
        <Input
          placeholder="Salla"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className="w-28"
        />
        <Button type="submit">Krijo grupin</Button>
      </div>

      {error ? (
        <p className="mt-4 text-sm font-medium text-red-600">{error}</p>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Sistemi blokon automatikisht përplasjet e instruktorit ose sallës në
          të njëjtën kohë.
        </p>
      )}
    </form>
  );
}
