import React from "react";
import { useState } from "react";
import Card from "../components/Card";
import InformativeCard from "../components/InformativeCard";

function CardHolder() {
  const [groups, setGroups] = useState([
    {
      id: 1,
      emri: "Grupi A",
      progresi: 63,
      studentet: 2,
      kursi: "React Frontend",
      instruktori: "Arben Krasniqi",
      tema: "Routing",
      orari: "Hën/Mër 18:00–20:00 · Salla 1",
    },
    {
      id: 2,
      emri: "Grupi B",
      progresi: 50,
      studentet: 2,
      kursi: "Web Design me CSS",
      instruktori: "Elira Hoxha",
      tema: "CSS Grid",
      orari: "Mar/Enj 10:00–12:00 · Salla 2",
    },
  ]);

  const grupeAktive = groups.length;
  const progresiMesatar = Math.round(
    groups.reduce((s, g) => s + g.progresi, 0) / groups.length,
  );
  const studente = groups.reduce((s, g) => s + g.studentet, 0);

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

  function shfaqStatistikat() {
    return statistikat.map((s) => (
      <Card
        key={s.id}
        vlera={s.vlera}
        etiketa={s.etiketa}
        gradient={s.gradient}
      />
    ));
  }

  function shfaqGrupet() {
    return groups.map((g) => <InformativeCard key={g.id} {...g} />);
  }

  return (
    <main>
      <section className="mx-auto mt-6 max-w-5xl rounded-3xl bg-white p-6 text-zinc-900 shadow-xl shadow-indigo-200/50 ring-1 ring-zinc-200/70 sm:p-8">
        <h1 className="mb-4 text-xl font-bold tracking-tight text-zinc-900">
          Krahasimi i grupeve në kohë reale
        </h1>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {shfaqStatistikat()}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {shfaqGrupet()}
        </div>
      </section>
    </main>
  );
}

export default CardHolder;