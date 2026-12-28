import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Student({ groups, getGroupStats, onRegisterStudent }) {
  const [name, setName] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState(groups[0]?.id ?? "");
  const [message, setMessage] = useState("");

  const selectedGroup = groups.find((g) => g.id === Number(selectedGroupId));
  const stats = selectedGroup ? getGroupStats(selectedGroup) : null;

  function handleRegister(e) {
    e.preventDefault();
    if (!name.trim() || !selectedGroup) return;
    onRegisterStudent(selectedGroup.id, name.trim());
    setMessage(`${name.trim()} u regjistrua me sukses në ${selectedGroup.name}!`);
    setName("");
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-8">
      <form
        onSubmit={handleRegister}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <h2 className="mb-4 text-xl font-bold text-zinc-900">
          Regjistrohu si student
        </h2>

        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[220px] flex-1">
            <Input
              id="student-name"
              label="Emri dhe mbiemri"
              placeholder="p.sh. Arbër Krasniqi"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="student-group"
              className="text-sm font-medium text-zinc-700"
            >
              Grupi
            </label>
            <select
              id="student-group"
              value={selectedGroupId}
              onChange={(e) => setSelectedGroupId(Number(e.target.value))}
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-zinc-900 outline-none focus:border-violet-500"
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} – {getGroupStats(g).courseName}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit">Regjistrohu</Button>
        </div>

        {message && (
          <p className="mt-4 text-sm font-medium text-emerald-600">{message}</p>
        )}
      </form>

      {selectedGroup && stats && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-zinc-900">
              {selectedGroup.name} – {stats.courseName}
            </h3>
            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
              {stats.progress}% i përfunduar
            </span>
          </div>

          <p className="mb-5 text-sm text-zinc-500">
            Instruktori: {stats.instructorName} · {selectedGroup.days.join("/")}{" "}
            {selectedGroup.start}–{selectedGroup.end} · {selectedGroup.room}
          </p>

          <div className="space-y-3">
            {stats.topics.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-900">
                    {t.week}: {t.title}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      t.completed
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {t.completed ? "Përfunduar" : "Në vazhdim"}
                  </span>
                </div>
                {(t.material || t.homework) && (
                  <div className="mt-2 space-y-1 text-xs text-zinc-600">
                    {t.material && <p>Materiali: {t.material}</p>}
                    {t.homework && <p>Detyra: {t.homework}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
