import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

export default function CourseForm({ onAddCourse }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onAddCourse(name.trim());
    setName("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
    >
      <h2 className="mb-4 text-xl font-bold text-zinc-900">Kurs i ri</h2>
      <div className="flex items-center gap-3">
        <Input
          id="course-name"
          placeholder="Emri i kursit"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-64"
        />
        <Button type="submit">Shto kursin</Button>
      </div>
    </form>
  );
}
