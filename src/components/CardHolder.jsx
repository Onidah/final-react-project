import Card from "./Card";
import InformativeCard from "./InformativeCard";

function CardHolder({ groups = [], getGroupStats }) {
  const enrichedGroups = groups.map((g) => {
    const stats = getGroupStats ? getGroupStats(g) : null;
    return {
      id: g.id,
      emri: g.name,
      progresi: stats ? stats.progress : g.progress ?? 0,
      studentet: Array.isArray(g.students) ? g.students.length : g.students ?? 0,
      kursi: stats ? stats.courseName : "—",
      instruktori: stats ? stats.instructorName : "—",
      tema: stats ? stats.nextTopic : "—",
      orari: `${g.days.join("/")} ${g.start}–${g.end} · ${g.room}`,
    };
  });

  const grupeAktive = enrichedGroups.length;
  const progresiMesatar =
    grupeAktive > 0
      ? Math.round(
          enrichedGroups.reduce((s, g) => s + g.progresi, 0) / grupeAktive
        )
      : 0;
  const studente = enrichedGroups.reduce((s, g) => s + g.studentet, 0);

  const statistikat = [
    {
      id: 1,
      vlera: grupeAktive,
      etiketa: "Grupe aktive",
      gradient: "from-indigo-600 to-violet-600",
    },
    {
      id: 2,
      vlera: `${progresiMesatar}%`,
      etiketa: "Progresi mesatar",
      gradient: "from-pink-500 to-orange-500",
    },
    {
      id: 3,
      vlera: studente,
      etiketa: "Studentë",
      gradient: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <main>
      <section className="mx-auto mt-6 max-w-5xl rounded-3xl bg-white p-6 text-zinc-900 shadow-xl shadow-indigo-200/50 ring-1 ring-zinc-200/70 sm:p-8">
        <h1 className="mb-4 text-xl font-bold tracking-tight text-zinc-900">
          Krahasimi i grupeve në kohë reale
        </h1>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statistikat.map((s) => (
            <Card
              key={s.id}
              vlera={s.vlera}
              etiketa={s.etiketa}
              gradient={s.gradient}
            />
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {enrichedGroups.map((g) => (
            <InformativeCard key={g.id} {...g} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default CardHolder;
