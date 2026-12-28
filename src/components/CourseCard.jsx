import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

export default function CourseCard({ course, onAddTopic }) {
  const [topic, setTopic] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!topic.trim()) return;
    onAddTopic(course.id, topic.trim());
    setTopic("");
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
      <div className="flex items-center gap-2">
        <h3 className="text-base font-bold text-zinc-900">{course.name}</h3>
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          {course.topics.length} tema
        </span>
      </div>

      {course.topics.length > 0 && (
        <ol className="my-5 list-decimal space-y-1 pl-10 text-base text-zinc-800">
          {course.topics.map((t) => (
            <li key={t.id}>{t.title}</li>
          ))}
        </ol>
      )}

      <form
        onSubmit={handleSubmit}
        className={`flex items-center gap-3 ${
          course.topics.length === 0 ? "mt-5" : ""
        }`}
      >
        <Input
          id={`topic-${course.id}`}
          placeholder="Tema/java e re"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-64"
        />
        <Button type="submit" variant="secondary">
          + Shto temë
        </Button>
      </form>
    </div>
  );
}
