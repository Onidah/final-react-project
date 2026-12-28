import { useState } from "react";

export default function InstructorProgressBoard({ groups = [], getGroupStats }) {
  const [filterGroupId, setFilterGroupId] = useState("all");

  const rows = groups.map((group) => {
    const stats = getGroupStats ? getGroupStats(group) : null;
    const topics = stats?.topics ?? [];
    const completedTopics = topics.filter((t) => t.completed).length;
    const materialsCount = topics.filter((t) => t.material?.trim()).length;
    const homeworksCount = topics.filter((t) => t.homework?.trim()).length;

    const attendanceDates = Object.keys(group.attendance || {});
    const latestDate = attendanceDates.sort().at(-1);
    const latestRecord = latestDate ? group.attendance[latestDate] : {};
    const totalStudents = Array.isArray(group.students) ? group.students.length : 0;
    const presentCount = Object.values(latestRecord || {}).filter(Boolean).length;

    return {
      id: group.id,
      name: group.name,
      courseName: stats?.courseName ?? "—",
      instructorName: stats?.instructorName ?? "—",
      schedule: `${group.days.join("/")} ${group.start}–${group.end}`,
      room: group.room,
      progress: stats?.progress ?? 0,
      completedTopics,
      totalTopics: topics.length,
      nextTopic: stats?.nextTopic ?? "—",
      materialsCount,
      homeworksCount,
      totalStudents,
      latestDate,
      presentCount,
    };
  });

  const visibleRows =
    filterGroupId === "all"
      ? rows
      : rows.filter((r) => r.id === Number(filterGroupId));

  const avgProgress =
    rows.length > 0
      ? Math.round(rows.reduce((sum, r) => sum + r.progress, 0) / rows.length)
      : 0;

  const totalMaterials = rows.reduce((sum, r) => sum + r.materialsCount, 0);
  const totalHomeworks = rows.reduce((sum, r) => sum + r.homeworksCount, 0);

  return (
    <section className="mx-auto mt-6 max-w-5xl space-y-6 rounded-3xl bg-white p-6 text-zinc-900 shadow-xl shadow-indigo-200/50 ring-1 ring-zinc-200/70 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-zinc-900">
            Ecuria e mësimdhënies sipas grupeve
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Krahasim i fokusuar te temat e kryera, materialet, detyrat dhe prezenca e fundit.
          </p>
        </div>

        <select
          value={filterGroupId}
          onChange={(e) => setFilterGroupId(e.target.value)}
          className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
        >
          <option value="all">Të gjitha grupet</option>
          {rows.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name} – {r.courseName}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-violet-700">
            Mesatarja e temave
          </div>
          <div className="mt-2 text-3xl font-bold text-zinc-900">{avgProgress}%</div>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Materiale të ngarkuara
          </div>
          <div className="mt-2 text-3xl font-bold text-zinc-900">{totalMaterials}</div>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-amber-700">
            Detyra të caktuara
          </div>
          <div className="mt-2 text-3xl font-bold text-zinc-900">{totalHomeworks}</div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Grupi</th>
              <th className="px-4 py-3">Progresi</th>
              <th className="px-4 py-3">Tema e radhës</th>
              <th className="px-4 py-3">Materiale / Detyra</th>
              <th className="px-4 py-3">Prezenca e fundit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleRows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-4">
                  <div className="font-semibold text-zinc-900">{row.name}</div>
                  <div className="text-xs text-slate-500">
                    {row.courseName} · {row.schedule} · {row.room}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-violet-600"
                        style={{ width: `${row.progress}%` }}
                      />
                    </div>
                    <span className="font-semibold text-zinc-800">
                      {row.progress}%
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    {row.completedTopics}/{row.totalTopics} tema
                  </div>
                </td>
                <td className="px-4 py-4 font-medium text-zinc-800">
                  {row.nextTopic}
                </td>
                <td className="px-4 py-4 text-xs text-slate-600">
                  {row.materialsCount} materiale · {row.homeworksCount} detyra
                </td>
                <td className="px-4 py-4 text-xs text-slate-600">
                  {row.latestDate ? (
                    <>
                      <span className="font-semibold text-zinc-900">
                        {row.presentCount}/{row.totalStudents}
                      </span>{" "}
                      ({row.latestDate})
                    </>
                  ) : (
                    "Pa regjistrim"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
